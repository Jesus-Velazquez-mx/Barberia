# Barbershop App — Technical Architecture

For the product/business context behind these decisions, see [`barbershop-app-overview.md`](./barbershop-app-overview.md).

## 1. System Components & Tech Stack

The repository is a monorepo of four independent projects, each with its own dependencies and no shared workspace tooling:

- **`backend/`** — Express 5 + TypeScript (ESM) + PostgreSQL (`pg`). Owns the database, the business rules, and the orchestration of the AI service and S3.
- **`frontend/`** — Vite + React 19 + TypeScript + Tailwind v4 single-page app, deployed as a Cloudflare Worker.
- **`ai_service/`** — stateless FastAPI microservice (Python, `uv`) for face-shape detection and haircut recommendations. Called only by the backend.
- **`android/`** — Kotlin + Jetpack Compose client (feature-based Clean Architecture, Hilt DI). Client-facing only by design: it serves clients exclusively, and staff (receptionist/manager) features such as check-in and walk-in registration are web-only.

All clients talk to the Express backend over REST; none of them talk to PostgreSQL, S3, or the AI service directly. The backend is the only component that does. There is no iOS codebase yet. The system supports multiple barbershop locations, starting with 2; this is a confirmed multi-tenancy requirement and is reflected in the data model (see §1.4).

**Implementation status at a glance**

- **Backend**: every route group needed by the current feature set is implemented end to end — auth, users, clients, managers, barbers, receptionists, shops, shifts, service categories and offered services, supplies and supply categories, appointments (create, walk-ins included, list, get, edit, cancel, check-in, manual no-show), availability, the loyalty program (automatic reward at booking and a status endpoint), and AI recommendations with S3 photo upload. Appointments move to `completed` only through a periodic job (§1.5.1). Not implemented: supply stock movements; confirmations and notifications for booking, editing and cancelling appointments (appointment reminders by Telegram are implemented); reports other than barber performance; route-level role middleware (role checks live in services); refresh tokens; reassigning a barber's shift or shop.
- **Web**: role-gated routes for clients, managers and receptionists, with most flows wired to the API. Client CRUD for staff views is still mock-backed (see §1.1). A placeholder page component exists but is not routed. For loyalty, clients see their progress on their profile page, the booking summary previews the reward, and appointment views show a reward badge, the free service, the amount due and reward notes on cancel and no-show (§1.1).
- **AI service**: face-shape detection and haircut recommendation are implemented. It is not deployed by CI.
- **Android**: login, home and profile screens only (view, edit, delete account, logout). No booking, appointments, recommendations or loyalty screens yet.

### 1.1 Client applications

All clients are "thin": they hold UI state and call the backend API.

- **Web (Vite + React 19 + TypeScript + Tailwind v4)** — a client-side single-page app with no SSR and no server-side logic. Routing is `react-router-dom` v7 (`createBrowserRouter`); forms use `react-hook-form`.
  - **Routes**: public landing (`/`), `/login`, `/register`; `/client/*` (home, booking, appointments and detail, recommend-haircut, profile); `/manager/*` (home, staff, clients, appointments, booking, inventory with supplies and supply categories, management with shops, shifts, services and service categories, reports); `/receptionist/*` (home, appointments, booking, clients, inventory, services). Each group is wrapped in `components/auth/RoleProtectedRoute.tsx`. Barbers have no account, so there is no barber-facing view.
  - **Structure**: `pages/` (route-level composition) → `containers/` (state and logic, e.g. `LoginContainer.tsx`) → `components/` (presentational). `context/AuthContext.tsx` holds the authenticated user and token and persists both to `localStorage`.
  - **API access**: `services/apiClient.ts` is a thin `fetch` wrapper around `VITE_API_URL`. It unwraps the `{data, message, error}` envelope and throws a typed `ApiError`. Per-domain modules (`authService`, `appointmentService`, `availabilityService`, `recommendationService`, `shiftService`, `shopService`, `staffService`, `supplyService`, `supplyCategoryService`, `offeredServiceService`, `serviceCategoryService`, `userService`, `clientService`, `reportService`, `loyaltyService`) build on it.
  - **Loyalty data**: `loyaltyService.getLoyaltyStatus(token, clientId)` returns the `LoyaltyStatus` type (`types/loyaltyType.ts`). `appointmentService` maps `rewardDiscount` and `amountDue` onto every `AppointmentRecord` it returns. `getRewardPreview` (`utils/appointmentUtils.ts`) previews the discount for a set of selected services with the same rule as the backend, for the booking summary and for service changes in the edit modal; it is only a preview, and the server response is the authority. Views of an existing appointment never work out the discount themselves: they take the free service from `rewardDiscount` and the total from `amountDue`, use `getAppointmentSubtotal` only for the crossed-out full total, and share `OriginalPrice` and `ServicePrice` (`components/appointments/RewardPriceComponents.tsx`). `createAppointment` sends nothing about the reward. Loyalty UI must read from the endpoint, not from `completedServicesCount` on the stored user object, which goes stale.
  - **Mocks**: `services/clientService.ts` returns mock data for list, create, update and delete (`mocks/adminMock.ts`). Only `searchClients` calls the API. `mocks/supplyMock.ts` is not imported anywhere.
  - **Deployment**: `wrangler.toml` defines the production Worker `barberia-frontend` (served at `barberia.erickdh.com`) and a `[env.staging]` Worker, `barberia-frontend-staging`. CI deploys only to production, from `main` (see §3.1). No CI step deploys the staging Worker.
- **Android (Kotlin + Jetpack Compose)** — `minSdk` 26, `targetSdk` 37, Hilt, Retrofit, DataStore. Features live under `features/<name>/{data,domain,presentation,di}`: `login`, `home` (current user) and `perfil` (view, edit via `PUT /api/users`, delete account via `DELETE /api/users/:id`, logout). The session is persisted through DataStore (`core/datastore`). Debug builds point `BASE_URL` at `http://10.0.2.2:3000/` (the emulator's host loopback). There is no Android CI yet.
- **iOS (Swift)** — planned, not started.

All clients share one OpenAPI contract (REST). The backend generates it with `swagger-jsdoc` / `swagger-ui-express`, served at `/api-docs`, from JSDoc annotations on each route file. Generating client SDKs from that spec is not set up yet.

### 1.2 Backend (Express + PostgreSQL, EC2)

**Owns:**

- **Auth and authorization.** Email/password login and self-registration (always as `client`), and a token-verification endpoint. Role and scope checks are enforced in services, through `services/userPermissions.ts`, not in middleware (see §4).
- **Appointments.** Create, list, get, edit (`PUT /api/appointments/:id`), cancel (`/:id/cancel`), check-in (`/:id/check-in`) and manual no-show (`/:id/no-show`) are implemented. Availability is computed in `availabilityService.ts`. Staff create walk-ins through the create endpoint with `isWalkIn: true`. Periodic jobs check in walk-ins, complete checked-in appointments and mark no-shows (§1.5.1). See "Appointment editing & cancellation" below.
- **Staff and organization.** Barbers (`/api/barbers`), receptionists (`/api/receptionists`), managers (`PUT /api/managers`, title only), shops (`/api/shops`, with `/:id/barbers`, `/:id/receptionists` and `/:id/availability`), and shifts (`/api/shifts`).
- **Catalogs and inventory.** Service categories (`/api/servicesCategories`) and offered services (`/api/offeredServices`, backed by the `services` table) are shared across shops. Supply categories (`/api/suppliesCategories`) and supplies (`/api/supplies`) are per shop. Supply stock and movements are modeled in the schema but no code reads or writes them yet.
- **Clients.** `/api/clients` (list, get, create, update, delete), plus `PUT /api/clients` for a client updating their own record.
- **Users.** `PUT /api/users` (shared personal data) and `DELETE /api/users/:id`, with the rules in `userPermissions.ts` (see §1.4).
- **AI recommendations.** `POST /api/recommendations/generate`, `GET /api/recommendations` (history), `GET /api/recommendations/test` (AI health passthrough), and `GET /api/presigned-url` (S3 upload for a client's photo). See §1.3 and §1.5.
- **Loyalty.** A running counter on `clients`, maintained by DB triggers (see §1.4). The reward is applied automatically inside the booking transaction, and `GET /api/clients/:id/loyalty` (`loyaltyService.ts`) returns a client's progress. The eligibility rule is one pure function, `evaluateReward` (`utils/loyalty.ts`), shared by both, next to the `LOYALTY_REWARD_THRESHOLD` constant (see §2).
- **Reporting.** `GET /api/reports/barber-performance` (managers only, scoped to their shops): per-barber completed vs. booked appointments and services in a shop and date range. `reportRepository.ts` aggregates in SQL, and day boundaries are resolved in `BUSINESS_TIMEZONE`. Business-rule messages are returned in Spanish because the web client shows them as they come. Other reports are not started (see §5).
- **Notifications.** Appointment reminders by Telegram are implemented. Confirmations on booking and notifications on edit or cancel are not (see §1.6).
- **Test scaffolding.** `/api/listarTests`, `/api/crearTest`, `/api/actualizarTest`, `/api/eliminarTest` operate on a throwaway `test` table. They are a template and a CI smoke test for DB connectivity, not part of the product.
- It should NOT contain haircut-recommendation model logic. That lives in the AI microservice so it can be iterated on, scaled and swapped independently.

It runs in a Docker container on a single AWS EC2 instance (free tier), listening on **plain HTTP only** on port 3000. TLS is terminated upstream by Apache (see §3). It is reachable externally at `barberia-api.erickdh.com`, a Cloudflare-managed subdomain pointing at the EC2 instance.

**Layered structure** — the team decided against per-feature module folders in favor of one flat directory per technical layer under `backend/src/`:

- `routes/` — route definitions and Swagger/OpenAPI JSDoc annotations. Aggregated by `routes/routes.ts`. Route groups: `authRoutes`, `userRoutes`, `clientRoutes`, `managerRoutes`, `barberRoutes`, `receptionistRoutes`, `shopRoutes`, `shiftRoutes`, `serviceCategoryRoutes`, `offeredServiceRoutes`, `suppliesCategoryRoutes`, `supplyRoutes`, `appointmentRoutes`, `recommendationRoutes`, `notificationLogRoutes`, `reportRoutes`, `testRoutes`.
- `controllers/` — request and response handling only; delegates to `services`. Every controller is wired to a route.
- `services/` — business logic and orchestration, framework-agnostic (no req/res). This is where authorization lives (`userPermissions.ts`), along with `appointmentService.ts`, `availabilityService.ts`, `aiService.ts`, `bucketService.ts`, `jwtTokenService.ts`, and the per-domain services.
- `repositories/` — data access with parameterized SQL through the shared `pg` pool. All repositories are implemented, including `notificationLogRepository.ts` (reminder queries and `notifications_log` writes). `appointmentRepository.ts` holds the row-locking logic (see below); when booking for a registered client it also locks the client row through `getLoyaltyStateForUpdate` in `clientRepository.ts`.
- `types/` — split into `entities/` (one interface per DB table) and `dto/` (request and response contracts).
- `utils/` — response envelope helpers (`apiResponse.ts`), entity-to-DTO mappers (`appointmentMapper.ts` also derives the free service of a reward appointment), `loyalty.ts` (reward threshold and eligibility rule), `businessTime.ts` (business timezone handling), `photoKey.ts` (S3 key derivation), and header and session helpers.
- `errors/` — `ApiError.ts`, a typed error with an `ApiErrorCode` enum that maps to HTTP status codes.
- `connection/` — singleton `pg` Pool (`connectDB` / `getPool` / `closeDB`) plus an `RDSClient` from `@aws-sdk/client-rds`. TLS to RDS is required for any environment except `local`, using `global-bundle.pem` (the AWS RDS CA bundle). The Dockerfile downloads a fresh copy at build time, and the repo also tracks one. A `pg` type parser makes `NUMERIC`/`DECIMAL` columns parse as JS `number`.

**API contract**: every response follows a standard envelope, `{ data, message, error }`, produced by `sendSuccess` / `sendFail` in `utils/apiResponse.ts`. Request validation uses `zod` schemas inline in controllers. Business-rule failures are thrown as `ApiError`. Its codes include `NOT_FOUND`, `INVALID_CREDENTIALS`, `USER_ALREADY_EXISTS`, `FORBIDDEN`, `CONFLICT`, `INVALID_INPUT` and `ACCOUNT_DEACTIVATED`, so controllers map each failure mode to a response without string-matching messages.

**Auth (implemented)**

- `POST /api/auth/register` hashes the password with `bcrypt` (cost factor 10) and always creates a `client` user. The insert runs in a transaction that checks for an existing email first.
- `POST /api/auth/login` verifies the password. Both endpoints return a JWT (`jsonwebtoken`, HS256 by default) signed with `JWT_SECRET`, carrying `{id, role, email}` claims and a **24-hour expiry**. There is no refresh-token flow, so a client must log in again after expiry.
- `POST /api/auth/verify-token` checks that a token is valid.
- Controllers read the bearer token with `extractBearerFromHeader`. `isUserSessionValid` decodes it and rejects soft-deleted staff (`isUserActive` checks `managers.deleted_at` / `receptionists.deleted_at`; clients are always active).
- The frontend stores the token and user object in `localStorage` (see §1.1). The Android client stores its session in DataStore. The earlier open question about token storage is resolved in favor of `localStorage` on the web, accepting its XSS-exposure trade-off over a cookie-based approach, since there is no server to set an HttpOnly cookie.

**Appointment editing & cancellation (both implemented)** — `PUT /api/appointments/:id` (`updateAppointment` in `appointmentService.ts`, `updateAppointmentWithServices` in `appointmentRepository.ts`, `canEditAppointment` / `isWithinClientEditCutoff` in `userPermissions.ts`). The body is partial and strict: `clientId`, `guestClientName` and `shopId` are rejected with 400. `PUT /api/appointments/:id/cancel` (`cancelAppointment`, `cancelAppointmentById`) shares the same prologue (`loadModifiableAppointment`): scope via `canEditAppointment`, `scheduled`/`rescheduled` only, future only, and the 8-hour client cutoff. It takes an optional `reason` (max 255) stored in `cancellation_reason`, sets `cancelled_at`, and leaves `is_reward_redemption` untouched.

The business rules (overview §3.1) translate into these requirements:

- **Authorization**: `canEditAppointment` resolves scope like `canCreateAppointment`. A client may act only on their own registered appointments (`client_id` = their id; never guest appointments). **Only clients** are subject to the cutoff: `scheduled_start - now() >= 8 hours`, an absolute-instant comparison with no business-timezone conversion. A receptionist may act on appointments whose `shop_id` is their shop. A manager may act on any shop returned by `getShopIdsByManagerId`. Barbers have no account, so they are never an actor.
- **Preconditions**: status must be `scheduled` or `rescheduled`. `checked_in`, `completed`, `cancelled` and `no_show` are rejected for both edit and cancel.
- **Editable vs. immutable fields**: editable are `scheduled_start` / `scheduled_end`, `barber_id`, the `appointment_services` rows, and `notes`. Immutable are `client_id`, `is_registered_client`, `guest_client_name` and `shop_id`. Moving to another shop means cancelling and creating a new appointment.
- **Reschedule window**: the new `scheduled_start` must fall between the booking date (`created_at`) and `created_at + 30 days`, in either direction, including the same day at another time. This bound is anchored on the booking date, while `MAX_BOOKING_DAYS_AHEAD = 30` in `availabilityService.ts` is anchored on today. The edit path enforces it explicitly, in addition to the availability check.
- **Barber re-assignment**: allowed only to a barber with the same `shop_id` as the original, who is not soft-deleted and is `is_accepting_bookings`. Keeping the same barber is always allowed.
- **Availability and overlap**: validated with the same logic as create (`getAvailableSlots`), but **excluding the appointment being edited** from the occupied intervals. Duration is the sum of the services' durations: unchanged services keep their `duration_minutes_at_booking` / `price_at_booking` snapshots, and added services use current catalog values. The update and the `appointment_services` replacement run in one transaction under the same barber-row `FOR UPDATE` lock used by `createAppointmentWithServices`, so concurrent edits and bookings yield one winner and a 409.
- **`rescheduled` occupies time** (done): the agenda query (`getBlockingAppointmentsByBarberIdsAndRange`) and the lock-time overlap checks treat `scheduled`, `rescheduled` and `checked_in` as occupying a barber's time. The same set is used by the barber-deletion guard (see §1.4).
- **Status transitions**: a reschedule (a change of `scheduled_start` or `barber_id`) sets `status = 'rescheduled'`. Notes-only and services-only edits keep the current status. A `rescheduled` appointment stays editable and cancellable any number of times. Cancelling sets `status = 'cancelled'`, `cancelled_at` and an optional `cancellation_reason`. The row is kept, never deleted.
- **Loyalty side effects**: the counter moves only when an appointment becomes `completed` (§1.4). Cancelling leaves `completed_services_count` untouched, so the client keeps the reward. **Marking a reward appointment `no_show` forfeits the reward and resets the count to `0`**: the `trg_appointments_reward_no_show` trigger does this in the database (see §1.4), so it applies whether the status change comes from the no-show job or from `PUT /api/appointments/:id/no-show`. Editing never adds or removes the reward: `is_reward_redemption` is set only by the system when the appointment is created (§2), no request field sets it, and the edit body rejects it with 400. Because the free service is derived, a services edit moves the discount to the new cheapest service on its own.
- **Guest and walk-in bookings**: `POST /api/appointments` accepts either a `clientId` or a `guestClientName`, which covers unregistered clients. With `isWalkIn: true`, a receptionist (own shop) or manager (shops they manage) registers a walk-in for the current business day; clients cannot. It is created as `scheduled`, and a job moves it to `checked_in` when `scheduled_start` arrives (§1.5.1).
- **Business timezone**: `BUSINESS_TIMEZONE` (default `America/Mazatlan`) drives the day boundaries in `businessTime.ts`.
- **Barber deletion**: the `trg_barbers_check_deletable` trigger blocks soft-deleting a barber while they have `scheduled`, `rescheduled` or `checked_in` appointments. Managers clear them with the endpoints above before deleting.
- **Audit trail**: only partial. `original_scheduled_start` is set once on insert and never changed, so the first booked time survives reschedules. `updated_at`, `cancelled_at` and `cancellation_reason` are the other traces. The previous barber and services are overwritten on edit.
- **API contract**: `rescheduled` is part of `APPOINTMENT_STATUSES` (zod) in `appointmentController.ts` and of the `status` filter in the OpenAPI annotation in `appointmentRoutes.ts`.

### 1.3 AI microservice (`ai_service/`)

Implemented as a FastAPI service, stateless, called only by the backend. It exposes an internal router under `/internal/v1`:

- `GET /internal/v1/health` — liveness; no API key.
- `POST /internal/v1/face/detect-structure` — takes a `photoKey` and returns one of the facial-structure types (`oval`, `triangle`, `heart`, `round`, `diamond`, `square`, `rectangle`). It runs a local PyTorch CNN (`models/model_85_nn_.pth`), which is downloaded and SHA256-verified at startup and baked into the Docker image.
- `POST /internal/v1/haircut/recommend` — takes a `photoKey`, the candidate haircut styles, and user data (facial structure, plus preferences if present), and returns a recommendation. The LLM may only choose from the candidate list. Its status is `recommended` or `no_suitable_haircut`.

Requests are authenticated with the `X-Internal-Api-Key` header, which must match `AI_SERVICE_API_KEY`. The service downloads the photo from S3 itself, using its own read-only credentials. It rejects any key outside `AWS_BUCKET_KEY_PREFIX_USER`, resizes the image to at most 1024 px on the longest side, and processes it in memory without writing it to disk.

The LLM provider is selected by `AI_PROVIDER`:

- `anthropic` — `ClaudeClient` calls the Anthropic API (`ANTHROPIC_MODEL`, default `claude-haiku-5-5`). **The photo bytes are sent to Anthropic** as an image attached to the prompt.
- `ollama` (default) — `OllamaClient` calls a local Ollama server (`OLLAMA_BASE_URL`), so the photo stays on the host running the service.

The backend orchestrates the two stages (see §2): it calls face detection only when the client has no stored facial structure, and then calls the recommendation endpoint. `ai_service/Dockerfile` builds an image with CPU-only PyTorch. CI does not build, push or deploy it yet.

**Planned hosting**: the service is intended to run on a separate local server, not on AWS, reachable from the EC2 instance over a private **Tailscale** network rather than the public internet. This supersedes the earlier plan to co-locate it on the EC2 instance. `AI_SERVICE_URL` is the env var the backend uses to reach it. No Tailscale configuration exists in the repository yet; the node setup is an operational task outside the code. The trade-off is that the recommendation feature depends on the local server's power and uptime, its internet connection (if `anthropic` is used), and the tunnel staying up. None of these fall under AWS's operational guarantees.

### 1.4 Database (PostgreSQL on RDS)

The schema is implemented in `backend/database/init_database.sql` (Postgres 18). It is the single source of truth: there is no migration tool, so schema changes mean editing that file. It is loaded into a real Postgres instance in CI (see §3.1).

**Tables**: `users`, `managers`, `shops`, `shifts`, `barbers`, `clients`, `receptionists`, `services_categories`, `services`, `supplies_categories`, `supplies`, `supply_stock`, `supply_movements`, `appointments`, `appointment_services`, `haircut_styles`, `haircut_style_facial_structures`, `recommendation_history`, `notifications_log`. The throwaway `test` table is used only by the scaffolded CRUD example and CI.

**Enums**: `user_role` (`client`, `manager`, `receptionist`), `facial_structure_type` (seven shapes), `appointment_status` (`scheduled`, `rescheduled`, `checked_in`, `completed`, `cancelled`, `no_show`), `notification_status`, `supply_movement_type` (`in`, `out`).

**Decided and implemented**

- **Multi-tenancy**: a single database with a `shop_id` column on shop-scoped tables (`barbers`, `receptionists`, `supplies`, `appointments`), not schema-per-tenant. `managers` are not shop-scoped directly. A manager owns zero or more shops via `shops.manager_id` (`NOT NULL`, `ON DELETE RESTRICT`), so a manager must be reassigned off all shops before deletion. Each shop has an `is_active` flag.
- **Primary keys**: UUID (`gen_random_uuid()`, built into Postgres core).
- **Role consistency**: `clients`, `managers` and `receptionists` are 1:1 extension tables keyed on `user_id → users.id`. `barbers` is the exception: barbers never log in, so `user_role` has no `barber` value and `barbers` is standalone, with its own `id`. A `check_user_role()` trigger rejects, for example, inserting a `managers` row for a user whose role is not `manager`.
- **Shifts**: a manager-managed catalog (`shifts`), seeded with `morning` (08:00–16:00) and `afternoon` (12:00–20:00). Managers manage shifts through `/api/shifts`; receptionists can only read them. The API enforces that a shift lasts exactly 4, 6 or 8 hours (`ALLOWED_SHIFT_HOURS`), that its name is unique, and that the last shift cannot be deleted. The database enforces that two shifts cannot share the same start and end time. Overlapping shifts are allowed. A shift cannot be deleted while any barber or receptionist is assigned to it. Each barber and receptionist has exactly one `shift_id`, set on creation. There is no endpoint to reassign it later.
- **Barbers**: `is_accepting_bookings` controls whether a barber takes new bookings. Barber updates (`PUT /api/barbers/:id`) cover personal data, `bio` and `isAcceptingBookings` only. Shop and shift cannot be changed.
- **Receptionist management**: `/api/receptionists` (`POST`, `GET /:id`, `PUT /:id`, `DELETE /:id`) and `GET /api/shops/:id/receptionists`, all manager-only. Every operation checks that the receptionist's shop is one the manager owns (`assertShopManaged`). Creating one inserts the `users` row (hashed password) and the `receptionists` row in one transaction. Deletion is a soft delete (`receptionists.deleted_at`). `POST` with the email of a soft-deleted receptionist reactivates them with the new data, shop and shift. An email belonging to a client, a manager or an active receptionist returns 409. `PUT` updates personal data only; shop and shift cannot be changed.
- **Users (`PUT /api/users`, `DELETE /api/users/:id`)**: these use `canUpdateUser` and the delete rules in `userService.ts`. They are not shop-scoped: a manager can update or delete any non-manager user, including a receptionist of another shop. A manager cannot touch another manager. This gap is open (see §5).
- **Loyalty**: a running counter, `clients.completed_services_count`, not a ledger. The `update_client_loyalty_count()` trigger fires when an appointment is inserted as, or updated to, `completed` with a registered client. It increments the counter, or, if the appointment is flagged `is_reward_redemption`, subtracts 6 and keeps any surplus (`GREATEST(count - 6, 0)`, so 8 becomes 2). Guest appointments and deleted clients (`client_id IS NULL`) are skipped. Cancelling leaves the counter alone. A second trigger, `trg_appointments_reward_no_show` (function `reset_client_loyalty_count_on_no_show()`), fires `AFTER UPDATE` when an appointment changes to `no_show` (and was not already `no_show`), is flagged `is_reward_redemption`, and has a registered client (`client_id IS NOT NULL`). It resets `completed_services_count` to `0`, which forfeits the redeemed reward and restarts the count. A `no_show` on a non-reward appointment does not touch the counter, and neither do guest appointments.
- **Reward guards** (implemented, safety net): `trg_appointments_check_reward_insert` (function `check_reward_redemption_insert()`) fires `BEFORE INSERT` only when `is_reward_redemption` is true. It rejects a NULL `client_id` (`BR001`), then locks the client row `FOR UPDATE` and rejects a `completed_services_count` below 6 (`BR002`) or another open (`scheduled`, `rescheduled`, `checked_in`) reward appointment for the same client (`BR003`). The lock serializes concurrent inserts on any code path. `trg_appointments_reward_immutable` (function `prevent_reward_redemption_change()`) rejects any `UPDATE` that changes `is_reward_redemption` (`BR004`). Other updates (edit, cancel, check-in, no-show, completion) are not revalidated. These SQLSTATEs are for tests and logs, not part of the public API error contract. In normal operation the booking transaction (#286) only sets the flag when the client qualifies, so the guards never fire.
- **Reward rules** (implemented; see §2): the reward is applied automatically when a qualifying registered client books an appointment. Nobody requests it, and there is no request field for it. It covers one service, the cheapest in the appointment (a single-service appointment is therefore fully free). `price_at_booking` keeps catalog prices, and the free service is derived (flag plus "cheapest snapshot"), not stored. A client can hold one open reward appointment at a time. `is_reward_redemption` is set only by the system at creation and is immutable. Eligibility is evaluated at creation only, never retroactively, and an edit that changes the services recalculates which one is free. On completion of a reward appointment the counter drops by 6 and any surplus is kept (`GREATEST(count - 6, 0)` in `update_client_loyalty_count()`, implemented). A `no_show` still resets the counter to `0`, surplus included. The reward is applied to registered clients booked by themselves or by staff, walk-ins included; guests never get it, and clients cannot create walk-ins. The threshold is a single backend constant, `LOYALTY_REWARD_THRESHOLD = 6` (the SQL triggers repeat the literal and must change with it). The API returns it, so no client application hard-codes it.
- **Clients**: `clients.facial_structure_type` caches the face-shape detection result, so detection runs once per photo. Uploading a new photo clears it (see §1.5).
- **User deletion**: clients are hard-deleted. Staff (barbers, managers, receptionists) are soft-deleted with their own `deleted_at timestamptz`. `users` has no `is_active` or `deleted_at` column. `appointments.client_id` is `ON DELETE SET NULL`, `notifications_log.client_id` and `recommendation_history.client_id` are `CASCADE`, and `barbers.shift_id` and `appointments.barber_id` are `RESTRICT`.
- **Soft-delete guards**: `trg_barbers_check_deletable` blocks setting `barbers.deleted_at` while the barber has `scheduled`, `rescheduled` or `checked_in` appointments (`rescheduled` is included). Terminal statuses do not block it. `trg_managers_check_deletable` blocks deleting a manager who still owns a shop. No guard exists for `receptionists.deleted_at`, because nothing has an FK on `receptionists.user_id`. `users.email` and `users.phone` stay globally `UNIQUE`, so a soft-deleted staff member's email or phone stays reserved.
- **Appointments**: `status` is an enum (see above). `is_walk_in` and `is_reward_redemption` are boolean flags. `barber_id` is nullable only for an unassigned walk-in, enforced by `chk_appointments_barber_required`. Guest bookings are supported. `client_id` is nullable (`ON DELETE SET NULL`), and `guest_client_name` holds the only data captured for a guest. An explicit `is_registered_client` boolean, set at creation and never changed, tells a guest apart from a registered client whose account was deleted. `chk_appointments_client_or_guest` enforces the pairing. `client_email` is a snapshot filled by `trg_appointments_set_client_email` on insert, so it survives client deletion. `original_scheduled_start` is captured on insert by `trg_appointments_set_original_start`. `checked_in_at` is set by the check-in endpoint (current time) and by the walk-in check-in job (`scheduled_start`); `completed_at` is set by the completion job (`scheduled_end`). `appointment_services` snapshots `price_at_booking` and `duration_minutes_at_booking`, so past revenue is not distorted by later catalog changes.
- **Service catalog**: `services_categories` and `services` are shared across shops and exposed as `/api/servicesCategories` and `/api/offeredServices`. The DB table is `services`, but the API calls them offered services.
- **Supplies**: `supplies` (identity: name, unit, SKU, category) is scoped **per shop**, with `supplies_categories` as a lookup. Mutable stock lives in `supply_stock`, which is split from identity because the two change at different rates. The `set_supplies_needs_reorder()` trigger derives `supply_stock.needs_reorder` on every insert or update, so application code never sets that flag directly. Only the supplies and categories endpoints are implemented.
- **Supply movements**: `supply_movements` is an append-only ledger of `in` and `out` entries. `quantity` is always positive, with direction from the type. It is **not** wired to `supply_stock`: nothing in the database or the API updates `quantity_on_hand` when a movement is inserted. `performed_by` is `NOT NULL` and references `users(id)` with no `ON DELETE` action, which is safe because staff are soft-deleted.
- **Availability**: there is no `availability_slots` table. Availability is computed in `availabilityService.ts` from the barber's shift, `is_accepting_bookings`, open days Monday–Saturday, 15-minute slots (`SLOT_STEP_MINUTES`), the `MAX_BOOKING_DAYS_AHEAD = 30` horizon from today, and the barber's blocking appointments (`scheduled`, `rescheduled`, `checked_in`). There is no exception table for time off or holidays.
- **Recommendations**: `haircut_styles` holds the catalog (`is_active` flag). `haircut_style_facial_structures` maps each style to the facial-structure types it suits. `recommendation_history` stores each request, both successful and failed (`error_message`). It records the suggestion text, confidence, reasoning, and `requested_at` and `completed_at`. The recommended styles (one or more) live in the join table `recommendation_history_haircut_styles`, with a `position` that keeps the AI's order; deleting a style (`ON DELETE CASCADE`) removes only its link, not the history entry.
- **Notifications**: `notifications_log` has `status` (`pending`, `sent`, `failed`), a free-text `trigger_type` (`reminder_24h` or `reminder_4h` today), `scheduled_for`, `sent_at`, `failure_reason`, `provider_message_id` (the Telegram message id) and `retry_count`. A unique index on `(appointment_id, trigger_type, scheduled_for)` makes each reminder idempotent. `client_id` is `NOT NULL`, so appointments for guests cannot have notifications, and the reminder views skip them (as well as walk-ins and appointments that are not `scheduled` or `rescheduled`). The reminder job writes `sent` and `failed` rows; the views `vw_appointment_reminder_candidates` and `vw_upcoming_appointment_reminders` select the due reminders.
- Every mutable table has a `set_updated_at()` trigger that keeps `updated_at` current on `UPDATE`.

**Still open**

- Whether `supply_stock` should be updated by a trigger from `supply_movements` rather than by the application in a transaction. This is undecided because no movement code exists yet.
- Loyalty ledger (decided: out of scope). Loyalty stays as the counter plus the `is_reward_redemption` flag. The counter answers "how many until the next free service"; a per-redemption history with timestamp and shop is not built.
- Time-off and one-off availability overrides. There is no exception table.
- Historical reporting needs beyond what the `appointment_services` snapshot provides.

### 1.5 Static assets and client photos (S3)

Client photos are stored in a private S3 bucket, not in Postgres. There is one photo per client, and its key is derived from the client's user id: `AWS_BUCKET_KEY_PREFIX_USER` + `userId` (`utils/photoKey.ts`). Uploading a new photo overwrites the old one.

- **Upload**: `GET /api/presigned-url` (client only) returns an S3 presigned POST for that key. It accepts only `image/*` content types and at most 5 MB, and expires after 120 seconds. Issuing the URL also clears the client's stored `facial_structure_type`, so the next recommendation re-detects it. The client uploads directly to S3 with the presigned POST, and the backend never proxies the bytes.
- **Read**: the backend sends only the `photoKey` to the AI service, which downloads the object with its own read-only credentials (see §1.3).
- **Delete**: deleting a client account also deletes the photo (`deleteUserPhoto` in `bucketService.ts`). This covers both `DELETE /api/users/:id` (the client deleting their own account) and `DELETE /api/clients/:id` (staff deleting a client). The photo is deleted after the permission and pending-appointment checks and before the database rows. If S3 fails, the account is not deleted, so a photo is never left without an owner. `DeleteObject` succeeds even when the client never uploaded a photo. The backend IAM user needs `s3:DeleteObject` on the user prefix. Without it, client account deletion fails with an error. Photos of accounts deleted before this change were not cleaned up.
- **Haircut catalog photos**: stock photos of each haircut live in the same bucket under `AWS_BUCKET_KEY_PREFIX_HAIRCUTS`, named after the haircut in snake_case (`Wolf Cut` → `wolf_cut.jpg`; `.jpg`, `.png` and `.webp` are supported). `GET /api/haircuts/:haircutId/image-url` (public, no token) looks up the haircut, probes the bucket with `HeadObject` for the existing extension and returns a presigned GET URL valid for 300 seconds. The backend IAM user needs `s3:GetObject` on the haircuts prefix and `s3:ListBucket` on the bucket (without it S3 answers 403 instead of 404 for missing keys).
- The key is never taken from the client. This means a user cannot ask for another user's photo to be analyzed.
- Other static assets (mainly images) are intended for the same bucket, but nothing else uses it yet.

### 1.5.1 Periodic jobs (`backend/src/jobs/`)

An in-process runner executes periodic jobs. It is started by `server.ts` only after the database connects, and stopped on `SIGTERM`/`SIGINT` as part of a graceful shutdown (it waits for in-flight runs, then the Telegram bot, the HTTP server and the pool are closed).

- **Groups**: jobs are registered in ordered groups (`buildJobGroups` in `jobs/index.ts`). Each group runs once immediately when the runner starts and then on its own interval; it runs its jobs sequentially, in order, sharing one `now` captured at the start of the run. A failing job is logged and the next jobs still run. Scheduling is a fixed-delay `setTimeout` chain, so a group never overlaps itself.
  - `appointment-status` (every `JOBS_INTERVAL_MS`, default 60 s): the required order is 1) walk-in auto check-in (`walkInCheckInJob`) → 2) complete (`completeAppointmentsJob`) → 3) no-show (`noShowJob`).
  - `appointment-reminders` (every `REMINDERS_JOB_INTERVAL_MS`, default 15 min): Telegram reminders (`processReminders`).
- **Multi-instance safety**: every group run is wrapped in `pg_try_advisory_lock(lockKey)` on a dedicated connection; if another instance holds it, the run is skipped. An advisory lock was chosen over `FOR UPDATE SKIP LOCKED` because it also protects jobs with external side effects (Telegram messages), which a row-level `SKIP LOCKED` update cannot. Status jobs must additionally be idempotent `UPDATE ... WHERE status IN (...)` statements.
- **Writing a job**: implement `Job` (`jobs/types.ts`): `run({ now })` returns `{ affected }` for the per-run log. Use `now` as a query parameter instead of SQL `now()` so the job can be tested deterministically; tests call the job function (or `runner.runGroupOnce(name, now)`) directly.
- **Configuration** (all optional): `JOBS_ENABLED` (`false` disables the runner; `tests/setup.ts` sets it by default), `JOBS_INTERVAL_MS`, `REMINDERS_JOB_INTERVAL_MS` (positive integers, validated in `globalConfig.ts`).

### 1.6 Notifications (Telegram)

**Appointment reminders are implemented, and Telegram is the only messaging channel.**
- **Linking**: the client opens **Recordatorios** in the web app, which shows a QR code with the link `https://t.me/<VITE_TELEGRAM_BOT_NAME>?start=<clientId>`. When the client presses *Start* in Telegram, the bot (`telegramBotService.ts`, started with the server and using long polling) stores the chat id in `clients.client_telegram_id` through `linkClientTelegram` and confirms in the chat. The bot needs `TELEGRAM_API_TOKEN`; without it the bot does not start. There is no option to unlink Telegram.
- **Scheduling**: the `appointment-reminders` job group (§1.5.1) runs `processReminders` every `REMINDERS_JOB_INTERVAL_MS` (default 15 min). The view `vw_upcoming_appointment_reminders` returns the appointments that are `scheduled` or `rescheduled`, belong to a registered client, are not walk-ins, and start inside one of two windows measured from the database `NOW()`: 23 h 30 min to 24 h 15 min ahead (`reminder_24h`) or 3 h 30 min to 4 h 15 min ahead (`reminder_4h`). It excludes those already logged as `sent` for the same appointment, trigger and `scheduled_for`.
- **Delivery**: for each row, the service builds the message and sends it with `sendTelegramNotification`. It writes `sent` (with the Telegram message id) or `failed` to `notifications_log`. A client without a linked Telegram gets a `failed` row (`Client without a linked client_telegram_id`). `failed` reminders are retried on every run while the appointment is still inside its window, and `retry_count` increases.
- **Reschedules and cancellations**: there is no queue of reminder jobs to re-time or remove. The views are evaluated on each run, so a rescheduled appointment gets new reminders for its new time (`scheduled_for` changes, the previous rows stay as history) and a cancelled appointment simply stops matching.
- **Manual test send**: `POST /api/notifications/reminders/test` (manager or receptionist) sends test messages for the candidate appointments without writing to `notifications_log`. The web app exposes it only as a test page for managers.
- **Not implemented**: confirmations on booking and notifications when an appointment is edited or cancelled are not sent (confirmed). Opt-out and per-client preferences do not exist, since Telegram is the only channel.
- **Scheduler decision**: the periodic in-process job runner with an advisory lock was chosen over SQS plus a worker. Missed runs after a restart are recovered on the next run, since the windows are evaluated against `NOW()` and the log is idempotent.

## 2. System Data Flows

**Booking an appointment** (implemented; reminders are sent later by the reminder job, and no confirmation message is sent at booking): the client or staff member sends `POST /api/appointments` with a registered `clientId` or a guest `guestClientName`, plus services and a barber. The backend checks the actor's scope (`canCreateAppointment`) and computes availability (`getAvailableSlots`). It then opens a transaction, takes the barber-row `FOR UPDATE` lock, re-checks overlaps, decides whether a registered client's appointment carries the loyalty reward (see "Receiving a loyalty reward" below), and writes the `appointments` row and its `appointment_services` snapshots. No reminder is enqueued: the reminder job finds the appointment on its own when it enters a reminder window (see §1.6).

**Editing or cancelling an appointment** (implemented): the actor sends `PUT /api/appointments/:id` or `PUT /api/appointments/:id/cancel`. The backend loads the appointment and checks the actor's scope (client: own appointment and at least 8 hours before `scheduled_start`; receptionist: their shop; manager: any shop they manage) and that `status` is `scheduled` or `rescheduled`. For an edit, it validates the 30-day-from-booking window, that a new barber is in the same shop, and availability excluding the appointment itself. It then runs one transaction under the barber lock: it updates the row, replaces `appointment_services`, and sets `status = 'rescheduled'` if the time or barber changed. For a cancel, it sets `status = 'cancelled'` and `cancelled_at`, leaving the loyalty counter untouched. No notification is sent for an edit or a cancellation. Reminders adjust on their own, because the reminder job evaluates the current appointment time and status on each run (see §1.6). Changing the shop or the client is not an edit: cancel and create a new appointment.

**Getting a haircut recommendation** (implemented):

1. The client uploads a photo directly to S3 with the presigned POST from `GET /api/presigned-url` (§1.5).
2. The client calls `POST /api/recommendations/generate`. The backend checks that the caller is a client, then loads the client record.
3. If the client has no stored `facial_structure_type`, the backend calls the AI service's `/face/detect-structure` with the `photoKey` and stores the result on the client.
4. The backend loads the active haircut styles that match the facial structure, falling back to all active styles if none match. It calls the AI service's `/haircut/recommend` with the `photoKey`, those candidates, and user data.
5. The AI service downloads the photo, calls the LLM (§1.3), and returns the recommendation. The LLM may only choose from the candidates.
6. The backend writes a `recommendation_history` row for the success or the error, then returns the result. A "no suitable haircut" outcome returns a fixed message, and the reason goes in `data`.

**Reminder delivery** (implemented): the `appointment-reminders` job runs every 15 minutes → `processReminders` reads `vw_upcoming_appointment_reminders` (24 h and 4 h windows) → for clients with a linked Telegram, it sends the message through the Telegram bot → it logs `sent` or `failed` in `notifications_log`, and failed reminders are retried on the next runs while the appointment is still inside its window.

**Receiving a loyalty reward** (implemented in the backend and the web app): the reward is applied automatically and nothing in the request asks for it. `POST /api/appointments` has no reward field, and an `isRewardRedemption` key in the body is ignored. Inside the booking transaction (`createAppointmentWithServices`), after the barber-row lock and only for a registered client, `getLoyaltyStateForUpdate` locks the client row `FOR UPDATE` on the same connection and reads `completed_services_count` and whether the client has another open reward appointment (`scheduled`, `rescheduled` or `checked_in`). `evaluateReward` then sets the flag to true when the count has reached the threshold (`LOYALTY_REWARD_THRESHOLD = 6`) and no other is open. The lock order is always barber, then client. Deciding inside the transaction means two concurrent bookings of the same client, even with different barbers, yield one reward appointment, and the other is a normal one. The same applies to staff bookings and walk-ins for a registered client. There are no rejections and no new error codes: a client who does not qualify, a guest, or a client who already has an open reward appointment simply gets a normal appointment. A database trigger repeats the invariants (registered client, count at the threshold, no other open reward appointment, flag immutable after insert), so no other code path can create an invalid reward appointment. `PUT /api/appointments/:id` rejects the flag. The free service is the cheapest of the appointment's `price_at_booking` snapshots (ties go to the lowest `service_id`) and is derived when the response is built (`getRewardDiscount` in `appointmentMapper.ts`), so editing the services recalculates it with nothing stored. Every response that returns an appointment carries `isRewardRedemption`, `rewardDiscount` (`{ serviceId, amount }`, or `null` for a normal appointment) and `amountDue` (the sum of the snapshots minus the discount, computed in integer cents to avoid floating-point residue). `GET /api/clients/:id/loyalty` returns `completedServicesCount`, `threshold`, `appointmentsUntilReward`, `rewardAvailable`, `hasOpenRewardAppointment` and `rewardAppliesOnNextBooking` (whether the next appointment booked will carry the reward). A client can read only their own status; any receptionist or manager can read any client's, since rewards are global. On completion, the `update_client_loyalty_count()` trigger subtracts 6 from `clients.completed_services_count` (never below 0), keeping any surplus. A cancelled reward appointment leaves the counter untouched, so the next booking gets the reward again. A `no_show` on a reward appointment forfeits the reward: the `trg_appointments_reward_no_show` trigger resets the counter to `0`, surplus included, on purpose (see §1.4).

**Logging in / registering** (implemented): the client submits credentials to `POST /api/auth/login` or `/register` → `userController` validates with `zod` → `authService` checks, hashes or verifies with `bcrypt` and queries `userRepository` → a JWT is signed and returned with the user record (minus `password_hash`) → the frontend stores both through `AuthContext`.

## 3. Deployment Infrastructure

### 3.1 Topology overview

- **Frontend**: a Vite SPA deployed as a **Cloudflare Worker** (`frontend/wrangler.toml`, with SPA fallback via `not_found_handling = "single-page-application"`). The CI job `frontend-deploy` deploys the production Worker from `main`. A `barberia-frontend-staging` Worker is defined in `wrangler.toml` but no CI step deploys it. No SSR and no server-side logic.
- **Backend**: a multi-stage **Docker image** (`Dockerfile`: a build stage compiles TypeScript; the runtime stage installs production dependencies and downloads the RDS CA bundle). It is pushed to Docker Hub as `jesusvelazquezmx/barberia:latest`. It runs on a **single AWS EC2 instance** (free tier) via `docker run --network host --restart unless-stopped`, with env vars injected from GitHub secrets and variables by the `backend-deploy` job over SSH. The container listens on HTTP only (port 3000). Env vars: `DB_HOST`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `JWT_SECRET`, `AI_SERVICE_URL`, `AI_SERVICE_API_KEY`, `AI_PROVIDER`, `FRONTEND_URL`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION`, `AWS_BUCKET`, `AWS_BUCKET_KEY_PREFIX_USER`. The restart policy closes the gap noted in the earlier revision of this document.
- **AI microservice**: `ai_service/Dockerfile` builds an image (`python:3.13-slim`, CPU-only PyTorch, with the face model baked in). It is not built or deployed by CI. Hosting is planned on a local server joined to the **Tailscale** tailnet (see §1.3).
- **Reverse proxy**: **Apache** on the same EC2 instance, handling HTTP/HTTPS ingress, TLS termination (the Cloudflare Origin Certificate) and proxying to the backend. This configuration is outside the repository. No load balancer, judged unnecessary at current scale. Trade-off: no built-in health checks, failover or horizontal scaling.
- **DNS**: managed in **Cloudflare**. `barberia.erickdh.com` → the Cloudflare Worker (frontend). `barberia-api.erickdh.com` → the EC2 instance (backend, via Apache).
- **RDS**: PostgreSQL, single primary. No read replica yet.
- **S3**: the private photo bucket (§1.5). The backend and the AI service both use the same bucket and key prefix.
- **Networking**: a single EC2 instance means Apache on the instance is the public-facing edge. RDS should sit in a private subnet or security group reachable only from the backend's instance.
- **CI/CD**: one GitHub Actions workflow, `.github/workflows/cicd-package.yml`, triggered on pushes and pull requests to `main` and `dev`. A `changes` job uses a path filter, so each project's tests run only when that project changes:
  1. **`backend-tests`** — spins up a `postgres:18` service, loads `backend/database/init_database.sql`, and runs the Jest/Supertest suite with `ENV=local`. Also runs the Prettier check.
  2. **`frontend-tests`** — installs dependencies, builds, lints and runs the Prettier check.
  3. **`ai-service-tests`** — installs dependencies with `uv` and runs `pytest`.
  4. **`test`** — aggregate gate. Fails if any of the above failed or was cancelled.
  5. **`frontend-deploy`** (needs `test`, only on push to `main`) — builds and deploys the production Worker with `wrangler`.
  6. **`docker-hub`** (needs `test`, only on push to `main`) — builds the backend `Dockerfile` and pushes `jesusvelazquezmx/barberia:latest`.
  7. **`backend-deploy`** (needs `docker-hub`) — SSHes into the EC2 host, pulls the new image, and replaces the running container.

  Deploys happen only from `main`. There is no staging backend, and no deployment from `dev`. Android has no CI.
- **Local development**: `backend/docker-compose.yml` runs only Postgres 18 (with the schema mounted as the init script). The backend runs un-containerized with `npm run dev` (`tsx watch`). `ai_service` runs with `uv run uvicorn`, and the Ollama server is started separately if the `ollama` provider is used.
- **Observability**: CloudWatch for the AWS side at minimum. Still open: centralized error tracking (Sentry or similar) and monitoring for the Cloudflare Worker. Nothing beyond default AWS and Cloudflare logging is configured.
- **Environments**: the frontend has dev, staging and production definitions (local `vite dev` against `.env.development`, a staging Worker in `wrangler.toml`, and production from `main`), but only production is deployed by CI. The backend has local (`docker-compose`) and production (the single EC2 instance, deployed only from `main`). A `dev`-branch backend change is tested in CI but never deployed before merging to `main`.

### 3.2 Backend/Apache setup: AWS EC2 + Apache + Cloudflare + Express (in Docker)

**Goal:** run a containerized Express.js backend on EC2, publicly reachable through a custom domain, with Cloudflare proxying and terminating visitor TLS, and Apache acting as a local reverse proxy to the container. This part is configured on the host, not in the repository.

#### 3.2.1 Components & Flow

```
Visitor → Cloudflare (proxy, TLS termination for visitors, orange cloud DNS)
        → EC2 Security Group (ports 80 + 443 open to 0.0.0.0/0)
        → Apache (listens on 80/443, holds Cloudflare Origin Cert)
        → Reverse proxy (mod_proxy) → Docker container (localhost:3000, plain HTTP, --network host)
```

#### 3.2.2 Setup Completed So Far

1. **DNS/Cloudflare**: the EC2 instance's public IP is registered as an **A record**, with the proxy enabled (orange cloud).
2. **EC2 Security Group**: inbound rules for ports 80 and 443 from `0.0.0.0/0`. This is required because proxied traffic arrives from **Cloudflare's IP ranges**, not the visitor's IP. An overly narrow Security Group causes a **522 error**.
3. **Cloudflare Origin Certificate**: generated in the Cloudflare dashboard (SSL/TLS → Origin Server, RSA 2048). Saved on the instance:
   - `/etc/ssl/cloudflare/cert.pem` (644 permissions)
   - `/etc/ssl/cloudflare/key.pem` (600 permissions)
4. **Apache SSL configuration**: `mod_ssl` enabled (`a2enmod ssl`). The SSL vhost (`default-ssl.conf` on Ubuntu, or `ssl.conf` on RHEL/Amazon Linux) points `SSLCertificateFile` and `SSLCertificateKeyFile` at the cert and key above. Apache restarted with `sudo systemctl restart apache2`.
5. **Cloudflare SSL/TLS mode**: set to **Full (strict)**, so Cloudflare trusts the Origin Cert and encrypts the Cloudflare-to-origin leg.
6. Confirmed working: the domain loads over HTTPS through Cloudflare.

#### 3.2.3 Key Troubleshooting Notes

- **522 error** = Cloudflare could not reach the origin at all (TCP timeout). Almost always a Security Group or firewall issue.
- **521 error** = Cloudflare reached the origin, but the origin refused the connection. Typically nothing is listening on the expected port and protocol (e.g. SSL mode set to Full with no valid TLS listener on 443).
- Cloudflare Origin Certificates are **only trusted by Cloudflare**. Direct HTTPS requests to the EC2 IP show a certificate warning. This is expected, since the Security Group only needs to serve traffic arriving via Cloudflare.

#### 3.2.4 Running the Express app in Docker

Decision made: **keep Apache in front as a reverse proxy** rather than having Express handle TLS directly, and run the Express app inside a Docker container rather than under a process manager such as `pm2`.

1. The Express app runs as plain HTTP on `localhost:3000`, with no TLS logic in Node. Apache handles all TLS.
2. Enable the Apache proxy modules: `sudo a2enmod proxy proxy_http`.
3. Add to the SSL vhost, alongside the certificate directives:
   ```apache
   ProxyPreserveHost On
   ProxyPass / http://localhost:3000/
   ProxyPassReverse / http://localhost:3000/
   ```
4. Restart Apache: `sudo systemctl restart apache2`.
5. The container runs with `--network host` (so `localhost:3000` is reachable from Apache on the host) and `--restart unless-stopped`. Its env vars are injected at `docker run` time by the `backend-deploy` job (§3.1), not baked into the image or read from a `.env` file on the host.

The AI microservice is not reached through Apache. It is called directly over the private Tailscale network (see §1.3), so no public routing rule is needed for that leg.

## 4. Cross-Cutting Concerns to Design Explicitly

- **Auth**: a JWT session with role claims (manager, receptionist, client) is implemented for login and registration (§1.2): 24-hour expiry, no refresh flow, token and user persisted to `localStorage` on the web and to DataStore on Android. Still open: a refresh-token strategy, or whether "log in again after 24h" is acceptable long-term.
- **Authorization**: role and scope checks live in services, through `services/userPermissions.ts`. There is no route-level middleware. Each protected controller extracts the bearer token itself (`extractBearerFromHeader`), and each service enforces the role. A gap remains: `PUT /api/users` and `DELETE /api/users/:id` let a manager act on any non-manager user, including receptionists of other shops (see §1.4).
- **Background jobs**: an in-process periodic runner exists (§1.5.1). AI processing, if recommendations stop being instant, is still undecided.
- **Image handling**: presigned uploads, the 5 MB and `image/*` limits, key derivation, and in-memory processing in the AI service are implemented (§1.5). Still open: retention rules, consent and disclosure, and whether photos sent to Anthropic under `AI_PROVIDER=anthropic` are acceptable (§5).
- **Rate limiting and abuse prevention**: especially around booking (slot spam) and the recommendation endpoint (LLM cost). Nothing is implemented yet.
- **CORS**: the `cors` middleware allows a single origin, `FRONTEND_URL` (`http://localhost:5173` when `ENV=local`; otherwise the env var, set from a GitHub variable), with methods `GET`, `POST`, `PUT` and `DELETE`. Because only one origin is allowed, the staging frontend cannot call the production backend unless `FRONTEND_URL` points to it.
- **Validation**: request bodies are validated with `zod` in controllers. Errors return a validation response through `sendValidationError`.
- **Single point of failure**: the backend container runs alone on one EC2 instance behind a single Apache process, with no load balancer and no queue. The restart policy now covers container crashes and host reboots, but an instance failure still needs manual recovery. The AI microservice is a second, independent single point of failure outside AWS, reachable only while its Tailscale connection is up. It is worth deciding what the recommendation feature does (queue, retry, or fail gracefully to the client) when that server or tunnel goes down. Today the backend returns an error and records it in `recommendation_history`.

## 5. Technical Open Questions

**Haircut recommendations (AI microservice)**
- Where photos are processed. Face-shape detection always runs on the local PyTorch model, so that photo never leaves the host. The recommendation step sends the photo to Anthropic when `AI_PROVIDER=anthropic`, and keeps it on the local Ollama server when `AI_PROVIDER=ollama`. Decide which provider runs in production and whether sending photos to Anthropic needs client disclosure or consent.
- How long photos are retained. A photo stays in S3 until the client uploads a new one or deletes their account (§1.5). There is no retention policy for active accounts.
- What consent or disclosure clients need (biometric data regulations vary by region).
- Tailscale operational details for the local AI server (§1.3): how its node and auth key are provisioned and rotated, whether tailnet ACLs restrict connectivity to the EC2 instance and this node, and the timeout and retry behavior the backend should use when the tunnel or the local server is unreachable.
- Whether recommendations should be reusable or editable by barbers (for example, a barber annotating the AI's suggestion).

**Fidelity/loyalty program**
- The counter and trigger (§1.4) implement the decided flat rule: each completed appointment adds 1 to the count, regardless of services or price, so no per-service or per-price weighting is needed and the integer counter is the final design.
- Rewards do not expire and no other promotions exist (decided), so there is no expiry date or promotion-combination logic to model.
- No redemption ledger will be built (decided). Any redemption reporting can only be derived from `appointments.is_reward_redemption` and the appointment timestamps.
- Reward rules are decided and implemented in the backend (see §1.4 and §2): the reward is applied automatically at booking (no request field, no opt-out), it covers the cheapest service of the appointment, one open reward appointment per client, the flag is set only by the system at creation and is immutable, eligibility is evaluated at creation only and not retroactively, a services edit recalculates the free service, completion subtracts 6 from the counter and keeps the surplus, and registered clients get it whoever books, walk-ins included, while guests never do. The end-to-end verification is tracked in #281 (#292).
- The free service is derived from the flag and the price snapshots, not stored (decided). Reports that need the discount must repeat the rule "cheapest snapshot of a reward appointment" in SQL, and a future change of the rule would recompute past appointments.
- The `no_show` reset of the counter is implemented in the database by `trg_appointments_reward_no_show` (§1.4) and is kept on purpose: it resets to `0`, surplus included, as an incentive to attend.

**Appointments & scheduling**
- Availability is derived from shifts and recurring Monday–Saturday hours. There is no mechanism for one-off exceptions (a barber's day off, a holiday closure, extended hours).
- Completion has no manual endpoint: only the completion job moves an appointment to `completed`. Walk-ins, check-in and no-show are available through the API.
- Whether the lack of a full audit trail and of reschedule or cancellation limits should be revisited once reporting needs are known. Only `original_scheduled_start` is kept.
- Waitlists and any no-show penalty beyond forfeiting a redeemed reward remain undefined.
- Reassigning a barber's shift, or a receptionist's shop or shift, has no endpoint.

**Authorization**
- `/api/users` (`PUT` and `DELETE`) is not shop-scoped for managers. Decide whether a manager should be able to act on any receptionist, or only those of shops they manage, and align `PUT /api/users` and `DELETE /api/users/:id` with `/api/receptionists`, which already checks shop ownership.

**Notifications**
- Reminders are implemented with Telegram as the only channel (§1.6). Remaining open items: whether to send booking confirmations and notifications for edits and cancellations (not implemented), and whether clients need a way to unlink Telegram (not available today).

**Inventory**
- Whether `supply_stock` should be updated by a trigger from `supply_movements` or by the application in a transaction. No movement code exists yet.

**Reporting**
- What reports the manager needs besides barber performance, which is a single aggregate SQL query. This determines whether that simple SQL reporting layer is enough or a proper analytics pipeline is needed.

**Non-functional / operational**
- Expected scale beyond the roughly 100-user, 2-shop starting target. This affects whether the single free-tier EC2 instance remains adequate, whether the local server has enough capacity for the face-detection and LLM workload, and whether a load balancer becomes necessary.
- Data privacy and compliance requirements (GDPR, CCPA, or local equivalents), especially given facial photos and the Telegram chat id stored for reminders.
- Payment processing: decided. Payment is always made in person at the barbershop, and the system does not handle payments or deposits, so cancellations and reschedules involve no refunds or charges.
- CI/CD for the five codebases (web, backend, AI service, Android, iOS) plus infra. GitHub Actions covers web (test, with production deploy only), backend (test, Docker build, deploy to production), and the AI service (test only, no deploy). Android and iOS have no CI yet. The staging Worker and any staging backend are not deployed.
- Secrets are GitHub Actions secrets, injected as plain env vars into the `docker run` command and into CI test runs. AWS Secrets Manager or Parameter Store would be more robust long-term, since the values otherwise live in shell history and `docker inspect` on the host.
- Route-level authorization is still missing (§4). Services enforce roles, but nothing rejects a request at the routing layer. This is worth adding before more business routes are built.

For the business decisions driving these questions, see [`barbershop-app-overview.md`](./barbershop-app-overview.md).
