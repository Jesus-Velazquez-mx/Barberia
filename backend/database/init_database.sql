-- ============================================================
-- Barbershop App — Core Schema
-- Postgres 18. gen_random_uuid() is built into core (no extension needed).
-- ============================================================

-- ---------- TESTING TABLE -----------
CREATE TABLE test (
	id_test CHAR(5),
	field_test VARCHAR(50)
);

-- ---------- ENUMS ----------

CREATE TYPE user_role AS ENUM ('client', 'manager', 'receptionist');
CREATE TYPE facial_structure_type AS ENUM ('oval', 'triangle', 'heart', 'round', 'diamond', 'square', 'rectangle');

CREATE TYPE appointment_status AS ENUM (
    'scheduled',    -- booked ahead of time, not yet arrived
    'rescheduled',
    'checked_in',   -- client has arrived (walk-in lands here immediately on creation)
    'completed',
    'cancelled',
    'no_show'
);

CREATE TYPE notification_status AS ENUM ('sent', 'failed', 'pending');

-- ---------- updated_at trigger helper ----------

CREATE FUNCTION set_updated_at() RETURNS trigger AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ---------- role-consistency trigger helper ----------
-- Each role-specific extension table (clients/barbers/managers/receptionists) is
-- 1:1 with users via user_id, but a plain FK can't enforce that users.role
-- actually matches the table being inserted into. This trigger does.

CREATE FUNCTION check_user_role() RETURNS trigger AS $$
DECLARE
    expected_role user_role;
    actual_role   user_role;
BEGIN
    expected_role := CASE TG_TABLE_NAME
        WHEN 'clients'       THEN 'client'
        WHEN 'managers'      THEN 'manager'
        WHEN 'receptionists' THEN 'receptionist'
    END::user_role;

    SELECT role INTO actual_role FROM users WHERE id = NEW.user_id;

    IF actual_role IS DISTINCT FROM expected_role THEN
        RAISE EXCEPTION 'user % has role % but table % requires role %',
            NEW.user_id, actual_role, TG_TABLE_NAME, expected_role;
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ---------- users (shared identity, role-gated) ----------

CREATE TABLE users (
    id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    role            user_role NOT NULL,
    email           varchar(255) NOT NULL UNIQUE,
    phone           varchar(10) UNIQUE,
    password_hash   text NOT NULL,
    first_name      varchar(100) NOT NULL,
    last_name       varchar(100) NOT NULL,
    birth_date      DATE NOT NULL,
    gender          varchar(10) NOT NULL,
    created_at      timestamptz NOT NULL DEFAULT now(),
    updated_at      timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_users_role ON users (role);
CREATE TRIGGER trg_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ---------- managers & shops (multi-tenancy root) ----------
-- A manager is created before being assigned to a shop; a shop always has exactly
-- one manager at creation time, and one manager may run multiple shops.

-- deleted_at: soft delete instead of hard delete, so shops.manager_id (RESTRICT)
-- keeps pointing at a real, named row instead of needing to be reassigned off a
-- row that's about to disappear. NULL = active. See trg_managers_check_deletable
-- below for the guard that blocks setting this while shops are still assigned.
CREATE TABLE managers (
    user_id     uuid PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    title       varchar(100),
    deleted_at  timestamptz
);

CREATE INDEX idx_managers_active ON managers (user_id) WHERE deleted_at IS NULL;
CREATE TRIGGER trg_managers_check_role BEFORE INSERT OR UPDATE ON managers
    FOR EACH ROW EXECUTE FUNCTION check_user_role();

CREATE TABLE shops (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    name        varchar(50) UNIQUE NOT NULL,
    street      varchar(50),
    postal_code CHAR(5),
    number      CHAR(4),
    phone       char(10),
    manager_id  uuid NOT NULL,
    is_active   boolean NOT NULL DEFAULT true,
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now()
);

-- manager_id is NOT NULL (a shop always has a manager) and RESTRICT, not SET NULL:
-- a manager must be reassigned off of all their shops before they can be deleted.
ALTER TABLE shops
    ADD CONSTRAINT fk_shops_manager
    FOREIGN KEY (manager_id) REFERENCES managers(user_id) ON DELETE RESTRICT;

CREATE INDEX idx_shops_manager ON shops (manager_id);
CREATE TRIGGER trg_shops_updated_at BEFORE UPDATE ON shops
    FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ---------- shifts (manager-managed catalog) ----------
-- Every barber and receptionist works one shift, Monday–Saturday. Managers create, edit and delete
-- shifts; overlapping shifts are allowed, but two shifts cannot share the exact same time range.
-- The 4/6/8-hour length rule is enforced by the API, not here.

CREATE TABLE shifts (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    name        varchar(50) NOT NULL UNIQUE,
    start_time  time NOT NULL,
    end_time    time NOT NULL CHECK (end_time > start_time),
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT shifts_time_range_unique UNIQUE (start_time, end_time)
);

CREATE TRIGGER trg_shifts_updated_at BEFORE UPDATE ON shifts
    FOR EACH ROW EXECUTE FUNCTION set_updated_at();

INSERT INTO shifts (name, start_time, end_time) VALUES
    ('morning',   '08:00', '16:00'),
    ('afternoon', '12:00', '20:00');

-- ---------- barbers (standalone staff, no login) ----------
-- Barbers never authenticate into the system, so they are not modeled as users:
-- this table holds their identity (name/contact) and work data directly instead
-- of extending a users row via user_id, the pattern the other staff/role tables
-- below still use.
--
-- deleted_at: soft delete instead of hard delete, so appointments.barber_id
-- (RESTRICT) keeps pointing at a real, named row instead of blocking deletion
-- forever once any appointment (even a completed one) references the barber.
-- NULL = active. See trg_barbers_check_deletable below for the guard that blocks
-- setting this while the barber has pending (scheduled/checked_in) appointments.
CREATE TABLE barbers (
    id                    uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    first_name            varchar(100) NOT NULL,
    last_name             varchar(100) NOT NULL,
    email                 varchar(255) UNIQUE NOT NULL,
    phone                 varchar(10) UNIQUE,
    birth_date            DATE NOT NULL,
    gender                varchar(10) NOT NULL,
    shop_id               uuid NOT NULL REFERENCES shops(id) ON DELETE RESTRICT,
    shift_id              uuid NOT NULL REFERENCES shifts(id) ON DELETE RESTRICT,
    bio                   text,
    is_accepting_bookings boolean NOT NULL DEFAULT true,
    deleted_at            timestamptz,
    created_at            timestamptz NOT NULL DEFAULT now(),
    updated_at            timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_barbers_shop ON barbers (shop_id);
CREATE INDEX idx_barbers_shift ON barbers (shift_id);
CREATE INDEX idx_barbers_active ON barbers (shop_id) WHERE deleted_at IS NULL;
CREATE TRIGGER trg_barbers_updated_at BEFORE UPDATE ON barbers
    FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ---------- role-specific extension tables (1:1 with users) ----------

CREATE TABLE clients (
    user_id                    uuid PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    facial_structure_type      facial_structure_type,
    completed_services_count   integer NOT NULL DEFAULT 0 CHECK (completed_services_count >= 0), -- completed appointments toward the next free reward; completing a reward subtracts 6 (surplus kept), a reward no-show resets to 0
    client_telegram_id          VARCHAR(64) NULL
);

CREATE TRIGGER trg_clients_check_role BEFORE INSERT OR UPDATE ON clients
    FOR EACH ROW EXECUTE FUNCTION check_user_role();

-- deleted_at: soft delete for the same reason as barbers/managers, even though
-- nothing currently has an FK pointing at receptionists.user_id (no guard trigger
-- is needed here — a plain UPDATE ... SET deleted_at = now() is always safe).
CREATE TABLE receptionists (
    user_id     uuid PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    shop_id     uuid NOT NULL REFERENCES shops(id) ON DELETE RESTRICT, -- receptionist works at one specific shop
    shift_id    uuid NOT NULL REFERENCES shifts(id) ON DELETE RESTRICT,
    deleted_at  timestamptz
);

CREATE INDEX idx_receptionists_shop ON receptionists (shop_id);
CREATE INDEX idx_receptionists_active ON receptionists (shop_id) WHERE deleted_at IS NULL;
CREATE TRIGGER trg_receptionists_check_role BEFORE INSERT OR UPDATE ON receptionists
    FOR EACH ROW EXECUTE FUNCTION check_user_role();

-- ---------- services catalog (shared/global across shops) ----------

CREATE TABLE services_categories (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    name        varchar(100) NOT NULL UNIQUE,
    description text,
    is_active   boolean NOT NULL DEFAULT true,
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_services_categories_updated_at BEFORE UPDATE ON services_categories
    FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TABLE services (
    id                uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    category_id       uuid NOT NULL REFERENCES services_categories(id) ON DELETE RESTRICT,
    name              varchar(150) NOT NULL,
    description       text,
    duration_minutes  integer NOT NULL CHECK (duration_minutes > 0),
    price             numeric(10,2) NOT NULL CHECK (price >= 0),
    is_active         boolean NOT NULL DEFAULT true,
    created_at        timestamptz NOT NULL DEFAULT now(),
    updated_at        timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_services_category ON services (category_id);
CREATE TRIGGER trg_services_updated_at BEFORE UPDATE ON services
    FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ---------- supplies (per-shop inventory, not a customer-facing catalog) ----------
-- "Products" in the docs actually means each shop's own stock of consumables
-- (scissors, shampoo, conditioner, etc.) used to deliver services — never sold to
-- or attached to a client's appointment, hence no link to appointments/appointment_services.
-- Split into identity (supplies: what the product is, rarely changes) and state
-- (supply_stock: current stock levels, re-priced/re-ordered often) so the two
-- change at different rates and can be updated independently.

CREATE TABLE supplies_categories (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    name        varchar(100) NOT NULL UNIQUE,
    description text,
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_supplies_categories_updated_at BEFORE UPDATE ON supplies_categories
    FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TABLE supplies (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    shop_id     uuid NOT NULL REFERENCES shops(id) ON DELETE CASCADE,
    category_id uuid NOT NULL REFERENCES supplies_categories(id) ON DELETE RESTRICT,
    name        varchar(150) NOT NULL,
    description text,
    unit        varchar(30) NOT NULL DEFAULT 'unit', -- e.g. 'bottle', 'box', 'unit'
    sku         varchar(50),
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now(),
    UNIQUE (shop_id, sku),
    UNIQUE (shop_id, name)
);

CREATE INDEX idx_supplies_shop ON supplies (shop_id);
CREATE INDEX idx_supplies_category ON supplies (category_id);
CREATE TRIGGER trg_supplies_updated_at BEFORE UPDATE ON supplies
    FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- 1:1 with supplies, same pattern as the role-extension tables (user_id as PK/FK).
CREATE TABLE supply_stock (
    supply_id         uuid PRIMARY KEY REFERENCES supplies(id) ON DELETE CASCADE,
    quantity_on_hand  integer NOT NULL DEFAULT 0 CHECK (quantity_on_hand >= 0),
    reorder_threshold integer CHECK (reorder_threshold >= 0),
    needs_reorder     boolean DEFAULT false NOT NULL,
    unit_cost         numeric(10,2) CHECK (unit_cost >= 0),
    is_active         boolean NOT NULL DEFAULT true,
    created_at        timestamptz NOT NULL DEFAULT now(),
    updated_at        timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_supply_stock_updated_at BEFORE UPDATE ON supply_stock
    FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- needs_reorder is derived, not user-set: true once stock drops to/below the
-- threshold, false again once restocked above it. NULL threshold means "no
-- threshold configured yet" — never flagged.
CREATE FUNCTION set_supplies_needs_reorder() RETURNS trigger AS $$
BEGIN
    NEW.needs_reorder := (NEW.reorder_threshold IS NOT NULL AND NEW.quantity_on_hand <= NEW.reorder_threshold);
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_supply_stock_needs_reorder BEFORE INSERT OR UPDATE ON supply_stock
    FOR EACH ROW EXECUTE FUNCTION set_supplies_needs_reorder();

-- ---------- supply_movements (historical log of stock in/out) ----------
-- Append-only ledger: rows are never updated, so no updated_at/trigger.
-- Every movement is made by a user either a receptionist or manager (never by the system), 
-- so performed_by is required on insert. Set as NOT NULL as only clients are hard deleted,
-- but they cannot perform a supply_movement

CREATE TYPE supply_movement_type AS ENUM ('in', 'out');

CREATE TABLE supply_movements (
    id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    supply_id      uuid NOT NULL REFERENCES supplies(id) ON DELETE CASCADE,
    movement_type  supply_movement_type NOT NULL,
    quantity       integer NOT NULL CHECK (quantity > 0), -- always positive; direction comes from movement_type
    unit_cost      numeric(10,2) CHECK (unit_cost >= 0),  -- cost at the time of the movement (relevant for 'in')
    reason         varchar(255),                          -- e.g. 'purchase', 'used in service', 'damaged'
    performed_by   uuid REFERENCES users(id) ON DELETE RESTRICT NOT NULL,
    created_at     timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_supply_movements_supply_created ON supply_movements (supply_id, created_at DESC);
CREATE INDEX idx_supply_movements_performed_by   ON supply_movements (performed_by);

-- ---------- appointments ----------
-- Barber availability is computed on the backend from shifts (barbers.shift_id) and
-- is_accepting_bookings, bounded to Monday-Saturday — see availabilityService.ts.
-- There is no availability_slots table: a weekly-template table mirroring shifts
-- (and never diverging from them, since nothing writes to it independently) would
-- just be a second source of truth for data shifts/is_accepting_bookings already hold.

CREATE TABLE appointments (
    id                          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    shop_id                     uuid NOT NULL REFERENCES shops(id) ON DELETE RESTRICT,
    -- client_id is NULL either for a guest booking, or for a registered client whose
    -- account was later deleted (SET NULL keeps the appointment as history).
    -- is_registered_client tells the two cases apart and never changes after creation.
    client_id                   uuid REFERENCES clients(user_id) ON DELETE SET NULL,
    is_registered_client        boolean NOT NULL,
    -- Snapshot of the registered client's name and email, filled automatically on insert by
    -- trg_appointments_set_client_snapshot. Survives client deletion (client_id goes NULL)
    -- so the appointment keeps traceability. NULL for guest bookings.
    client_name                 varchar(201),
    client_email                varchar(255),
    guest_client_name           varchar(100), -- only name is captured for unregistered clients
    barber_id                   uuid REFERENCES barbers(id) ON DELETE RESTRICT NOT NULL,
    is_walk_in                  boolean NOT NULL DEFAULT false,
    status                      appointment_status NOT NULL DEFAULT 'scheduled',
    original_scheduled_start    timestamptz NOT NULL,
    -- Last time the date/time or the barber changed. NULL = never rescheduled.
    -- Unlike status = 'rescheduled', it survives check-in, completion, cancellation and no-show.
    rescheduled_at              timestamptz,
    scheduled_start             timestamptz NOT NULL,
    scheduled_end               timestamptz NOT NULL,
    checked_in_at               timestamptz,
    completed_at                timestamptz,
    cancelled_at                timestamptz,
    cancellation_reason         varchar(255),
    notes                       text,
    is_reward_redemption        boolean NOT NULL DEFAULT false,
    created_at                  timestamptz NOT NULL DEFAULT now(),
    updated_at                  timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT chk_appointments_barber_required CHECK (is_walk_in = true OR barber_id IS NOT NULL),
    CONSTRAINT chk_appointments_time_order CHECK (scheduled_end > scheduled_start),
    -- registered: no guest name (client_id may be NULL after account deletion);
    -- guest: no client_id, guest name required
    CONSTRAINT chk_appointments_client_or_guest CHECK (
        (is_registered_client AND guest_client_name IS NULL)
        OR (NOT is_registered_client AND client_id IS NULL AND guest_client_name IS NOT NULL)
    )
);

-- The original start is captured from the first scheduled start when callers
-- do not provide a historical value, such as when creating a new appointment.
CREATE FUNCTION set_original_appointment_start() RETURNS trigger AS $$
BEGIN
    IF NEW.original_scheduled_start IS NULL THEN
        NEW.original_scheduled_start := NEW.scheduled_start;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_appointments_set_original_start
    BEFORE INSERT ON appointments
    FOR EACH ROW EXECUTE FUNCTION set_original_appointment_start();

CREATE INDEX idx_appointments_barber_start ON appointments (barber_id, scheduled_start);
CREATE INDEX idx_appointments_client_start ON appointments (client_id, scheduled_start DESC);
CREATE INDEX idx_appointments_shop_start   ON appointments (shop_id, scheduled_start);
CREATE INDEX idx_appointments_status       ON appointments (status);
CREATE TRIGGER trg_appointments_updated_at BEFORE UPDATE ON appointments
    FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- client_name and client_email are derived, not caller-set: copied from users at creation time
-- when the appointment belongs to a registered client. Guest bookings (client_id
-- NULL) leave both NULL. Fires on INSERT only, so the snapshot is never rewritten
-- after the client is deleted.
CREATE FUNCTION set_appointment_client_snapshot() RETURNS trigger AS $$
BEGIN
    IF NEW.client_id IS NOT NULL THEN
        SELECT
            NULLIF(concat_ws(' ', NULLIF(btrim(first_name), ''), NULLIF(btrim(last_name), '')), ''),
            email
        INTO NEW.client_name, NEW.client_email
        FROM users
        WHERE id = NEW.client_id;
    ELSE
        NEW.client_name := NULL;
        NEW.client_email := NULL;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_appointments_set_client_snapshot BEFORE INSERT ON appointments
    FOR EACH ROW EXECUTE FUNCTION set_appointment_client_snapshot();

-- Loyalty: every completed, non-reward appointment counts as one completed
-- appointment toward the client's next free service; completing a reward-redemption
-- appointment subtracts the threshold (6) and keeps any surplus, e.g. 8 -> 2
-- (see clients.completed_services_count); GREATEST is a safety net for the CHECK (>= 0).
-- The 6 is the same literal as the backend's LOYALTY_REWARD_THRESHOLD (#285) and the one in
-- check_reward_redemption_insert() (#284): the two SQL literals and the constant change together.
CREATE FUNCTION update_client_loyalty_count() RETURNS trigger AS $$
BEGIN
    IF NEW.is_reward_redemption THEN
        UPDATE clients SET completed_services_count = GREATEST(completed_services_count - 6, 0)
        WHERE user_id = NEW.client_id;
    ELSE
        UPDATE clients SET completed_services_count = completed_services_count + 1 WHERE user_id = NEW.client_id;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_appointments_loyalty_count_insert AFTER INSERT ON appointments
    FOR EACH ROW WHEN (NEW.status = 'completed' AND NEW.client_id IS NOT NULL)
    EXECUTE FUNCTION update_client_loyalty_count();
CREATE TRIGGER trg_appointments_loyalty_count_update AFTER UPDATE ON appointments
    FOR EACH ROW WHEN (NEW.status = 'completed' AND OLD.status IS DISTINCT FROM 'completed' AND NEW.client_id IS NOT NULL)
    EXECUTE FUNCTION update_client_loyalty_count();

-- A registered client loses a redeemed reward when the appointment becomes a no-show.
CREATE FUNCTION reset_client_loyalty_count_on_no_show() RETURNS trigger AS $$
BEGIN
    UPDATE clients SET completed_services_count = 0 WHERE user_id = NEW.client_id;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_appointments_reward_no_show AFTER UPDATE ON appointments
    FOR EACH ROW WHEN (
        NEW.status = 'no_show'
        AND OLD.status IS DISTINCT FROM 'no_show'
        AND NEW.is_reward_redemption
        AND NEW.client_id IS NOT NULL
    )
    EXECUTE FUNCTION reset_client_loyalty_count_on_no_show();

-- Reward-redemption guards (safety net). The booking transaction decides the reward and only
-- sets the flag when the client qualifies, so in normal operation these never fire; they stop
-- any other path (a script, a future endpoint, a bug) from creating an invalid reward appointment.
-- Rules: registered client only, completed_services_count >= 6 (same literal as the backend's
-- LOYALTY_REWARD_THRESHOLD), and at most one open (scheduled/rescheduled/checked_in) reward
-- appointment per client. The counter is checked at creation only: it legitimately stays >= 6
-- until the reward appointment completes, so edits, cancel, check-in, no-show and completion are
-- not revalidated. Custom SQLSTATEs (same pattern as 'BB001' / 'BM001') tell the guards apart in
-- tests and logs; they are not part of the public API error contract.
CREATE FUNCTION check_reward_redemption_insert() RETURNS trigger AS $$
DECLARE
    v_completed_services_count integer;
BEGIN
    IF NEW.client_id IS NULL THEN
        RAISE EXCEPTION 'reward redemption requires a registered client'
            USING ERRCODE = 'BR001';
    END IF;

    -- Lock the client row before validating, so concurrent bookings for the same client are
    -- serialized and both checks below read a state nobody else can change. The booking
    -- transaction already holds this lock (taken after the barber row), so here it is a re-lock;
    -- on any other path this trigger is the only one taking it.
    SELECT completed_services_count INTO v_completed_services_count
    FROM clients
    WHERE user_id = NEW.client_id
    FOR UPDATE;

    IF NOT FOUND OR v_completed_services_count < 6 THEN
        RAISE EXCEPTION 'client % has not reached the loyalty reward threshold', NEW.client_id
            USING ERRCODE = 'BR002';
    END IF;

    IF EXISTS (
        SELECT 1 FROM appointments
        WHERE client_id = NEW.client_id
          AND is_reward_redemption
          AND status IN ('scheduled', 'rescheduled', 'checked_in')
    ) THEN
        RAISE EXCEPTION 'client % already has an open reward appointment', NEW.client_id
            USING ERRCODE = 'BR003';
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_appointments_check_reward_insert BEFORE INSERT ON appointments
    FOR EACH ROW WHEN (NEW.is_reward_redemption)
    EXECUTE FUNCTION check_reward_redemption_insert();

-- is_reward_redemption is set only by the system at creation and never changes afterwards.
-- To change it, the appointment is cancelled and booked again (cancelling keeps the counter,
-- so the new appointment gets the reward again if the client still qualifies).
CREATE FUNCTION prevent_reward_redemption_change() RETURNS trigger AS $$
BEGIN
    RAISE EXCEPTION 'is_reward_redemption is immutable (appointment %)', OLD.id
        USING ERRCODE = 'BR004';
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_appointments_reward_immutable BEFORE UPDATE ON appointments
    FOR EACH ROW WHEN (OLD.is_reward_redemption IS DISTINCT FROM NEW.is_reward_redemption)
    EXECUTE FUNCTION prevent_reward_redemption_change();

-- ---------- staff soft-delete guards ----------
-- Barbers/managers/receptionists are soft-deleted (deleted_at set) instead of
-- removed, so appointments.barber_id / shops.manager_id keep pointing at a real,
-- identifiable row. These triggers fire only on the NULL -> NOT NULL transition
-- (the actual "delete") and block it if the row still has pending obligations.
-- Terminal appointments (completed/cancelled/no_show) never block deletion.

CREATE FUNCTION check_barber_deletable() RETURNS trigger AS $$
BEGIN
    IF OLD.deleted_at IS NULL AND NEW.deleted_at IS NOT NULL THEN
        IF EXISTS (
            SELECT 1 FROM appointments
            WHERE barber_id = NEW.id
              AND status IN ('scheduled', 'rescheduled', 'checked_in')
        ) THEN
            -- Custom SQLSTATE 'BB001' (instead of the generic P0001) so the backend can tell
            -- this guard apart from any other PL/pgSQL exception; see deleteBarber in barberService.ts.
            RAISE EXCEPTION 'barber % has pending appointments; cancel or reassign them first', NEW.id
                USING ERRCODE = 'BB001';
        END IF;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_barbers_check_deletable BEFORE UPDATE ON barbers
    FOR EACH ROW EXECUTE FUNCTION check_barber_deletable();

CREATE FUNCTION check_manager_deletable() RETURNS trigger AS $$
BEGIN
    IF OLD.deleted_at IS NULL AND NEW.deleted_at IS NOT NULL THEN
        IF EXISTS (SELECT 1 FROM shops WHERE manager_id = NEW.user_id) THEN
            -- Custom SQLSTATE 'BM001', same reason as 'BB001' above; see deleteUserById in userService.ts.
            RAISE EXCEPTION 'manager % still has shops assigned; reassign them first', NEW.user_id
                USING ERRCODE = 'BM001';
        END IF;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_managers_check_deletable BEFORE UPDATE ON managers
    FOR EACH ROW EXECUTE FUNCTION check_manager_deletable();

-- ---------- appointment_services (join + historical price/duration snapshot) ----------

CREATE TABLE appointment_services (
    id                          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    appointment_id              uuid NOT NULL REFERENCES appointments(id) ON DELETE CASCADE,
    service_id                  uuid NOT NULL REFERENCES services(id) ON DELETE RESTRICT,
    price_at_booking            numeric(10,2) NOT NULL CHECK (price_at_booking >= 0),
    duration_minutes_at_booking integer NOT NULL CHECK (duration_minutes_at_booking > 0),
    created_at                  timestamptz NOT NULL DEFAULT now(),
    UNIQUE (appointment_id, service_id)
);

CREATE INDEX idx_appointment_services_appointment ON appointment_services (appointment_id);
CREATE INDEX idx_appointment_services_service     ON appointment_services (service_id);

-- ---------- haircut styles (AI recommendation knowledge base) ----------
-- Global catalog, shared across shops, same pattern as services. The AI
-- recommendation service uses this as reference knowledge: each style lists
-- which facial structures it suits (a style can suit more than one, hence the
-- join table rather than a single facial_structure_type column).

CREATE TABLE haircut_styles (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    name        varchar(150) NOT NULL UNIQUE,
    description text,
    is_active   boolean NOT NULL DEFAULT true,
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_haircut_styles_updated_at BEFORE UPDATE ON haircut_styles
    FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TABLE haircut_style_facial_structures (
    haircut_style_id       uuid NOT NULL REFERENCES haircut_styles(id) ON DELETE CASCADE,
    facial_structure_type  facial_structure_type NOT NULL,
    PRIMARY KEY (haircut_style_id, facial_structure_type)
);

CREATE INDEX idx_haircut_style_facial_structures_type ON haircut_style_facial_structures (facial_structure_type);

-- ---------- haircut recommendations ----------

CREATE TABLE recommendation_history (
    id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    client_id       uuid NOT NULL REFERENCES clients(user_id) ON DELETE CASCADE,
    suggestion_text text,
    confidence      numeric(5,2),
    reasoning       text, -- LLM explanation: why the haircuts were chosen, or why no haircut fits
    error_message   text,
    requested_at    timestamptz NOT NULL DEFAULT now(),
    completed_at    timestamptz,
    created_at      timestamptz NOT NULL DEFAULT now(),
    updated_at      timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_recommendation_history_client ON recommendation_history (client_id, requested_at DESC);
CREATE TRIGGER trg_recommendation_history_updated_at BEFORE UPDATE ON recommendation_history
    FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- A recommendation can suggest several haircuts, hence a join table (same pattern as
-- haircut_style_facial_structures). position keeps the order the AI returned them in
-- (0 = first/best match). Deleting a haircut style removes only its link, so the history
-- entry survives with the remaining haircuts (previously the single FK was SET NULL).
CREATE TABLE recommendation_history_haircut_styles (
    recommendation_history_id  uuid NOT NULL REFERENCES recommendation_history(id) ON DELETE CASCADE,
    haircut_style_id           uuid NOT NULL REFERENCES haircut_styles(id) ON DELETE CASCADE,
    position                   smallint NOT NULL CHECK (position >= 0),
    PRIMARY KEY (recommendation_history_id, haircut_style_id),
    UNIQUE (recommendation_history_id, position)
);

CREATE INDEX idx_recommendation_history_haircut_styles_style ON recommendation_history_haircut_styles (haircut_style_id);

-- ---------- notifications ----------

CREATE TABLE notifications_log (
    id                   uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    appointment_id       uuid NOT NULL REFERENCES appointments(id) ON DELETE CASCADE,
    client_id            uuid NOT NULL REFERENCES clients(user_id) ON DELETE CASCADE,
    status               notification_status NOT NULL DEFAULT ('pending'),
    trigger_type         varchar(50) NOT NULL DEFAULT 'reminder', -- e.g. 'reminder_24h','reminder_2h' — kept free-text since timing is still open/configurable
    scheduled_for        timestamptz NOT NULL,
    sent_at              timestamptz,
    failure_reason       text,
    provider_message_id  varchar(255),
    retry_count          integer NOT NULL DEFAULT 0, -- Modificar ya cuando sepamos cómo funciona la api de whatsapp
    created_at           timestamptz NOT NULL DEFAULT now(),
    updated_at           timestamptz NOT NULL DEFAULT now()
);

-- scheduled_for = hora prevista del envío (scheduled_start - 24h/4h). Al reprogramar la cita
-- cambia scheduled_for, por lo que se genera un recordatorio nuevo y el anterior queda como historial.
CREATE UNIQUE INDEX IF NOT EXISTS uq_notifications_log_appointment_trigger
    ON notifications_log (appointment_id, trigger_type, scheduled_for);

-- Citas dentro de una ventana de recordatorio, sin considerar la bitácora (la usa también el envío de prueba)
CREATE OR REPLACE VIEW vw_appointment_reminder_candidates AS
SELECT
    w.*,
    -- Truncado a segundos: el valor viaja por un Date de JS (precisión de ms) y debe volver a coincidir exacto
    date_trunc('second', w.scheduled_start - CASE w.trigger_type
        WHEN 'reminder_24h' THEN INTERVAL '24 hours'
        ELSE INTERVAL '4 hours'
    END) AS scheduled_for
FROM (
    SELECT
        a.id AS appointment_id,
        a.scheduled_start,
        c.user_id AS client_id,
        u.first_name AS client_first_name,
        u.last_name AS client_last_name,
        c.client_telegram_id,
        CASE
            WHEN a.scheduled_start BETWEEN (NOW() + INTERVAL '23 hours 30 minutes')
                                       AND (NOW() + INTERVAL '24 hours 15 minutes')
                THEN 'reminder_24h'
            WHEN a.scheduled_start BETWEEN (NOW() + INTERVAL '3 hours 30 minutes')
                                       AND (NOW() + INTERVAL '4 hours 15 minutes')
                THEN 'reminder_4h'
        END AS trigger_type
    FROM appointments a
    JOIN clients c ON c.user_id = a.client_id
    JOIN users u ON u.id = c.user_id
    WHERE a.is_registered_client = true
      AND a.is_walk_in = false
      AND a.status IN ('scheduled', 'rescheduled')
) w
WHERE w.trigger_type IS NOT NULL;

-- Recordatorios pendientes: solo excluye los ya enviados ('sent'); los 'failed' se reintentan
-- en cada ejecución del cron mientras la cita siga dentro de su ventana.
CREATE OR REPLACE VIEW vw_upcoming_appointment_reminders AS
SELECT ca.*
FROM vw_appointment_reminder_candidates ca
WHERE NOT EXISTS (
    SELECT 1
    FROM notifications_log nl
    WHERE nl.appointment_id = ca.appointment_id
      AND nl.trigger_type = ca.trigger_type
      AND nl.scheduled_for = ca.scheduled_for
      AND nl.status = 'sent'
);

CREATE INDEX idx_notifications_log_appointment      ON notifications_log (appointment_id);
CREATE INDEX idx_notifications_log_status_scheduled ON notifications_log (status, scheduled_for);
CREATE TRIGGER trg_notifications_log_updated_at BEFORE UPDATE ON notifications_log
    FOR EACH ROW EXECUTE FUNCTION set_updated_at();

