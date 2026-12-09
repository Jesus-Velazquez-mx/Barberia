import { Router } from 'express';
import { cancel, checkIn, complete, create, getById, list, markNoShow, update } from '../controllers/appointmentController.js';

const router = Router();

/**
 * @swagger
 * /api/appointments:
 *   post:
 *     summary: Agenda una nueva cita
 *     tags: [Appointments]
 *     description: |
 *       Agenda una cita para un barbero, uno o más servicios y un horario. La sucursal se deriva del barbero (`barberId`), ya que cada barbero trabaja en una sola sucursal. `scheduledStart` debe ser uno de los `startTimes`
 *       devueltos por `GET /api/shops/{id}/availability` para ese barbero y esos mismos servicios. La duración de la cita es la suma de las duraciones de los servicios. Requiere token JWT.
 *       Permisos por rol:
 *       - client: solo para sí mismo (`clientId` se puede omitir); no puede agendar para invitados ni crear citas walk-in (403).
 *       - receptionist: para un cliente registrado (`clientId`) o un invitado (`guestClientName`), solo en su sucursal.
 *       - manager: para un cliente registrado (`clientId`) o un invitado (`guestClientName`), solo en las sucursales que administra.
 *       Walk-ins: al enviar `isWalkIn: true`, solo receptionist (su sucursal) o manager (sus sucursales) pueden registrarlo, y `scheduledStart` debe ser del día actual en la zona horaria del negocio (400 si es de otro día).
 *       Si dos personas intentan reservar el mismo horario al mismo tiempo, solo una lo obtiene; la otra recibe 409.
 *       Recompensa de lealtad: se aplica automáticamente; no se solicita ni se puede rechazar, y `isRewardRedemption` en el cuerpo se ignora.
 *       Si el cliente registrado tiene 6 o más en su contador y no tiene otra cita de recompensa abierta (`scheduled`, `rescheduled` o `checked_in`),
 *       el servicio de menor precio queda gratis (en empate, el de menor `serviceId`), lo agende él o el personal, también en walk-ins.
 *       Los invitados nunca la reciben. Quien no califica recibe una cita normal, sin error.
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [barberId, serviceIds, scheduledStart]
 *             properties:
 *               barberId: { type: string, format: uuid }
 *               serviceIds:
 *                 type: array
 *                 minItems: 1
 *                 items: { type: string, format: uuid }
 *                 description: Servicios de la cita, sin repetir.
 *               scheduledStart:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-10-20T09:00:00.000Z"
 *               clientId:
 *                 type: string
 *                 format: uuid
 *                 description: Cliente registrado. Excluyente con guestClientName.
 *               guestClientName:
 *                 type: string
 *                 maxLength: 100
 *                 description: Nombre del cliente no registrado. Excluyente con clientId.
 *               notes:
 *                 type: string
 *                 maxLength: 500
 *               isWalkIn:
 *                 type: boolean
 *                 description: Opcional. Marca la cita como un walk-in (cliente sin cita previa registrado por staff). Requiere rol manager o receptionist en su sucursal y fecha en el día actual del negocio.
 *     responses:
 *       201:
 *         description: Cita creada. `data` contiene la cita con `barberId` y la lista `services` agendados.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: object
 *                   properties:
 *                     id: { type: string, format: uuid }
 *                     shopId: { type: string, format: uuid }
 *                     barberId: { type: string, format: uuid }
 *                     barber:
 *                       type: object
 *                       nullable: true
 *                       description: Barbero de la cita. Se incluye aunque ya no acepte reservas o esté dado de baja.
 *                       properties:
 *                         id: { type: string, format: uuid }
 *                         firstName: { type: string, example: Juan }
 *                         lastName: { type: string, example: Pérez }
 *                     isWalkIn: { type: boolean }
 *                     client:
 *                       type: object
 *                       nullable: true
 *                       description: Solo para personal. Datos actuales del cliente registrado; null para invitados o cuentas eliminadas.
 *                       properties:
 *                         id: { type: string, format: uuid }
 *                         firstName: { type: string, example: Ana }
 *                         lastName: { type: string, example: López }
 *                         email: { type: string, example: ana@example.com }
 *                         phone: { type: string, nullable: true, example: "5512345678" }
 *                         completedServicesCount: { type: integer, example: 2 }
 *                     isRegisteredClient: { type: boolean, description: Solo para personal. }
 *                     clientName: { type: string, nullable: true, description: Solo para personal. Nombre del cliente registrado al agendar (se conserva si la cuenta se elimina); null para invitados. }
 *                     clientEmail: { type: string, nullable: true, description: Solo para personal. Correo del cliente registrado al agendar (se conserva si la cuenta se elimina); null para invitados. }
 *                     guestClientName: { type: string, nullable: true, description: Solo para personal. }
 *                     status: { type: string, example: scheduled }
 *                     scheduledStart: { type: string, format: date-time }
 *                     scheduledEnd: { type: string, format: date-time }
 *                     notes: { type: string, nullable: true }
 *                     isRewardRedemption: { type: boolean, description: La cita canjea la recompensa de lealtad. }
 *                     rewardDiscount:
 *                       type: object
 *                       nullable: true
 *                       description: Servicio gratis (el de menor precio de la cita). Es null si la cita no canjea recompensa.
 *                       properties:
 *                         serviceId: { type: string, format: uuid }
 *                         amount: { type: number, example: 200 }
 *                     amountDue: { type: number, example: 150, description: Suma de priceAtBooking menos rewardDiscount.amount. }
 *                     services:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           serviceId: { type: string, format: uuid }
 *                           priceAtBooking: { type: number, example: 200 }
 *                           durationMinutesAtBooking: { type: integer, example: 30 }
 *                     rescheduledAt: { type: string, format: date-time, nullable: true, description: Último cambio de fecha, hora o barbero; null si nunca se reagendó. }
 *                     createdAt: { type: string, format: date-time }
 *                     updatedAt: { type: string, format: date-time }
 *                 message: { type: string, example: Appointment created successfully }
 *       400:
 *         description: Error de validación en los campos proporcionados o walk-in programado fuera del día actual.
 *       401:
 *         description: Token ausente o inválido.
 *       403:
 *         description: Cuenta desactivada, el rol no tiene permiso para agendar esta cita o cliente intentando crear walk-in.
 *       404:
 *         description: Sucursal, barbero, servicio o cliente no encontrado / inactivo.
 *       409:
 *         description: |
 *           El horario ya no está disponible. `message` indica el motivo:
 *           - `Selected time slot has already passed`: solo walk-ins; la hora de inicio ya transcurrió según el reloj del servidor.
 *           - `Selected time slot is not available` o `Selected time slot is no longer available`: el horario no se ofrece o lo tomó otra reserva.
 *       422:
 *         description: Fecha pasada o fuera del rango agendable, o falta clientId / guestClientName.
 *       500:
 *         description: Error interno del servidor.
 */
router.post('/appointments', create);

/**
 * @swagger
 * /api/appointments:
 *   get:
 *     summary: Consulta citas
 *     tags: [Appointments]
 *     description: |
 *       Lista las citas cuyo inicio programado (`scheduledStart`) cae dentro de [`from`, `to`] (ambos inclusivos), ordenadas por inicio.
 *       Sin `from` ni `to` se usa la ventana agendable: de hoy 00:00 al fin del día hoy + 30 (último día que permite agendar la disponibilidad), 23:59:59.999, en la zona horaria del negocio.
 *       Si solo falta uno: `from` = hoy 00:00 y `to` = `from` + 31 días (menos 1 ms). El rango no puede ser negativo ni exceder 366 días. Requiere token JWT.
 *       Alcance por rol:
 *       - client: solo sus propias citas. Los filtros `clientId`, `shopId`, `clientType` y `barberId` se ignoran.
 *       - receptionist: las citas de la sucursal donde trabaja.
 *       - manager: las citas de las sucursales que administra.
 *       Un `shopId` fuera del alcance del personal responde 403.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: from
 *         schema: { type: string, format: date-time }
 *         description: Inicio del rango (ISO 8601, admite desfase horario). Por defecto hoy 00:00 hora del negocio.
 *         example: "2026-10-01T00:00:00-07:00"
 *       - in: query
 *         name: to
 *         schema: { type: string, format: date-time }
 *         description: Fin del rango, inclusivo. Por defecto el fin del día hoy + 30 (23:59:59.999 hora del negocio).
 *         example: "2026-10-31T23:59:59-07:00"
 *       - in: query
 *         name: status
 *         schema:
 *           type: array
 *           items: { type: string, enum: [scheduled, rescheduled, checked_in, completed, cancelled, no_show] }
 *         style: form
 *         explode: false
 *         description: Uno o varios estados, separados por comas o repitiendo el parámetro.
 *       - in: query
 *         name: clientId
 *         schema: { type: string, format: uuid }
 *         description: Solo recepción y gerentes. Citas de un cliente registrado.
 *       - in: query
 *         name: shopId
 *         schema: { type: string, format: uuid }
 *         description: Solo recepción y gerentes. Sucursal concreta (útil para gerentes con varias sucursales).
 *       - in: query
 *         name: clientType
 *         schema: { type: string, enum: [registered, visitor] }
 *         description: Solo recepción y gerentes. `registered` = agendadas por clientes registrados; `visitor` = clientes no registrados (invitados / walk-in).
 *       - in: query
 *         name: barberId
 *         schema: { type: string, format: uuid }
 *         description: Solo recepción y gerentes. Citas de un barbero.
 *       - in: query
 *         name: isWalkIn
 *         schema: { type: boolean }
 *         description: Solo recepción y gerentes. Filtra por citas walk-in (true) o normales (false).
 *     responses:
 *       200:
 *         description: Lista de citas (puede estar vacía). Cada cita incluye su lista `services`.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id: { type: string, format: uuid }
 *                       shopId: { type: string, format: uuid }
 *                       barberId: { type: string, format: uuid }
 *                       barber:
 *                         type: object
 *                         nullable: true
 *                         description: Barbero de la cita. Se incluye aunque ya no acepte reservas o esté dado de baja.
 *                         properties:
 *                           id: { type: string, format: uuid }
 *                           firstName: { type: string, example: Juan }
 *                           lastName: { type: string, example: Pérez }
 *                       isWalkIn: { type: boolean }
 *                       client:
 *                         type: object
 *                         nullable: true
 *                         description: Solo para personal. Datos actuales del cliente registrado; null para invitados o cuentas eliminadas.
 *                         properties:
 *                           id: { type: string, format: uuid }
 *                           firstName: { type: string, example: Ana }
 *                           lastName: { type: string, example: López }
 *                           email: { type: string, example: ana@example.com }
 *                           phone: { type: string, nullable: true, example: "5512345678" }
 *                           completedServicesCount: { type: integer, example: 2 }
 *                       isRegisteredClient: { type: boolean, description: Solo para personal. }
 *                       clientName: { type: string, nullable: true, description: Solo para personal. Nombre del cliente registrado al agendar (se conserva si la cuenta se elimina); null para invitados. }
 *                       clientEmail: { type: string, nullable: true, description: Solo para personal. Correo del cliente registrado al agendar (se conserva si la cuenta se elimina); null para invitados. }
 *                       guestClientName: { type: string, nullable: true, description: Solo para personal. }
 *                       status: { type: string, example: scheduled }
 *                       scheduledStart: { type: string, format: date-time }
 *                       scheduledEnd: { type: string, format: date-time }
 *                       notes: { type: string, nullable: true }
 *                       isRewardRedemption: { type: boolean, description: La cita canjea la recompensa de lealtad. }
 *                       rewardDiscount:
 *                         type: object
 *                         nullable: true
 *                         description: Servicio gratis (el de menor precio de la cita). Es null si la cita no canjea recompensa.
 *                         properties:
 *                           serviceId: { type: string, format: uuid }
 *                           amount: { type: number, example: 200 }
 *                       amountDue: { type: number, example: 150, description: Suma de priceAtBooking menos rewardDiscount.amount. }
 *                       services:
 *                         type: array
 *                         items:
 *                           type: object
 *                           properties:
 *                             serviceId: { type: string, format: uuid }
 *                             priceAtBooking: { type: number, example: 200 }
 *                             durationMinutesAtBooking: { type: integer, example: 30 }
 *                       rescheduledAt: { type: string, format: date-time, nullable: true, description: Último cambio de fecha, hora o barbero; null si nunca se reagendó. }
 *                       createdAt: { type: string, format: date-time }
 *                       updatedAt: { type: string, format: date-time }
 *                 message: { type: string, example: Appointments retrieved successfully }
 *       400:
 *         description: Parámetros inválidos (UUID, fecha, estado o clientType), `to` anterior a `from` o rango mayor a 366 días.
 *       401:
 *         description: Token ausente o inválido.
 *       403:
 *         description: Cuenta desactivada, recepcionista sin sucursal o `shopId` fuera de las sucursales del solicitante.
 *       500:
 *         description: Error interno del servidor.
 */
router.get('/appointments', list);

/**
 * @swagger
 * /api/appointments/{id}:
 *   get:
 *     summary: Consulta una cita por id
 *     tags: [Appointments]
 *     description: |
 *       Devuelve una cita sin importar su fecha ni su estado. Requiere token JWT.
 *       Alcance por rol:
 *       - client: solo sus propias citas.
 *       - receptionist: las citas de la sucursal donde trabaja.
 *       - manager: las citas de las sucursales que administra.
 *       El cliente recibe la cita sin los datos del cliente; el personal los recibe.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *         description: Id de la cita.
 *     responses:
 *       200:
 *         description: Cita encontrada. `data` tiene la misma forma que cada elemento de `GET /api/appointments`.
 *       400:
 *         description: Id con formato UUID inválido.
 *       401:
 *         description: Token ausente o inválido.
 *       403:
 *         description: Cuenta desactivada o la cita no está dentro del alcance del rol.
 *       404:
 *         description: Cita no encontrada.
 *       500:
 *         description: Error interno del servidor.
 */
router.get('/appointments/:id', getById);

/**
 * @swagger
 * /api/appointments/{id}:
 *   put:
 *     summary: Edita una cita
 *     tags: [Appointments]
 *     description: |
 *       Edita el horario, el barbero, los servicios y/o las notas de una cita. Todos los campos son opcionales, pero debe enviarse al menos uno;
 *       lo que no se envía se conserva. El cliente, el invitado y la sucursal no se pueden editar (cualquier otro campo responde 400): para cambiar
 *       de sucursal hay que cancelar la cita y crear una nueva. Requiere token JWT.
 *       Permisos por rol:
 *       - client: solo sus propias citas y solo si faltan 8 horas o más para la hora agendada.
 *       - receptionist: citas de la sucursal donde trabaja. No está sujeta al límite de 8 horas.
 *       - manager: citas de las sucursales que administra. No está sujeto al límite de 8 horas.
 *       Reglas:
 *       - Solo se editan citas futuras con estado `scheduled` o `rescheduled`; una cita en `checked_in` (o cualquier otro estado) ya no se puede editar.
 *       - Un nuevo `scheduledStart` debe ser uno de los `startTimes` de `GET /api/shops/{id}/availability` para el barbero y los servicios finales,
 *         **enviando `excludeAppointmentId` con el id de esta cita** para que su horario actual no la bloquee, y caer dentro de los 30 días
 *         posteriores a la fecha en que se agendó. Puede ser un día anterior o posterior, o el mismo día a otra hora.
 *       - En un servicio sin cita (walk-in) la fecha y la hora no se pueden cambiar: un `scheduledStart` distinto del actual responde 422
 *         (enviar el actual se acepta). El barbero, los servicios y las notas se pueden editar si hay disponibilidad a esa misma hora.
 *       - `barberId` debe ser un barbero activo de la misma sucursal que la cita; se puede conservar el mismo.
 *       - La duración es la suma de las duraciones de los servicios; si crece, el barbero debe tener tiempo libre suficiente. Los servicios que se
 *         conservan mantienen su precio y duración originales; los nuevos usan los valores actuales del catálogo.
 *       - Cambiar `scheduledStart` o `barberId` deja la cita en `rescheduled` y actualiza `rescheduledAt`; editar solo servicios o notas conserva
 *         ambos. `rescheduledAt` se mantiene aunque la cita pase después a otro estado.
 *       - La edición no agrega ni quita la recompensa de lealtad; si la cita la canjea, al cambiar los servicios se recalcula cuál es el gratis.
 *       Si una edición y otra reserva compiten por el mismo horario, solo una lo obtiene; la otra recibe 409.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *         description: Id de la cita.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             minProperties: 1
 *             additionalProperties: false
 *             properties:
 *               barberId: { type: string, format: uuid }
 *               serviceIds:
 *                 type: array
 *                 minItems: 1
 *                 items: { type: string, format: uuid }
 *                 description: Servicios finales de la cita (reemplazan a los actuales), sin repetir.
 *               scheduledStart:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-10-20T09:00:00.000Z"
 *               notes:
 *                 type: string
 *                 maxLength: 500
 *                 nullable: true
 *                 description: Envía null para borrar las notas.
 *     responses:
 *       200:
 *         description: Cita actualizada. `data` tiene la misma forma que la respuesta de `POST /api/appointments` (con `originalScheduledStart` sin cambios y `rescheduledAt` con la fecha del último cambio de horario o barbero).
 *       400:
 *         description: Error de validación (UUID, fecha, servicios repetidos, cuerpo vacío o campos no editables).
 *       401:
 *         description: Token ausente o inválido.
 *       403:
 *         description: Cuenta desactivada, la cita no está dentro del alcance del rol, o un cliente intenta editar con menos de 8 horas de anticipación.
 *       404:
 *         description: Cita, barbero o servicio no encontrado / inactivo.
 *       409:
 *         description: La cita ya no es editable (estado distinto de scheduled / rescheduled o ya inició) o el horario no está disponible.
 *       422:
 *         description: Barbero de otra sucursal o que no acepta reservas, nuevo horario fuera de los 30 días posteriores a la fecha en que se agendó, o intento de cambiar la fecha u hora de un walk-in.
 *       500:
 *         description: Error interno del servidor.
 */
router.put('/appointments/:id', update);

/**
 * @swagger
 * /api/appointments/{id}/cancel:
 *   put:
 *     summary: Cancela una cita
 *     tags: [Appointments]
 *     description: |
 *       Cancela una cita (status `cancelled`, se registra `cancelledAt` y el motivo opcional). Requiere token JWT. El cuerpo es opcional.
 *       Permisos por rol:
 *       - client: solo sus propias citas y solo si faltan 8 horas o más para la hora agendada.
 *       - receptionist: citas de la sucursal donde trabaja. No está sujeta al límite de 8 horas.
 *       - manager: citas de las sucursales que administra. No está sujeto al límite de 8 horas.
 *       Reglas:
 *       - Solo se cancelan citas futuras con estado `scheduled` o `rescheduled`; cualquier otro estado (incluida una cita ya cancelada) responde 409.
 *       - El horario del barbero queda libre para nuevas reservas.
 *       - Si la cita canjeaba una recompensa, el cliente la conserva; solo se pierde con no-show.
 *       - No hay reembolsos ni límite de cancelaciones.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *         description: Id de la cita.
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             additionalProperties: false
 *             properties:
 *               reason:
 *                 type: string
 *                 maxLength: 255
 *                 nullable: true
 *                 description: Motivo de la cancelación.
 *     responses:
 *       200:
 *         description: Cita cancelada. `data` tiene la misma forma que la respuesta de `PUT /api/appointments/{id}`.
 *       400:
 *         description: Error de validación (UUID, motivo demasiado largo o campos no permitidos).
 *       401:
 *         description: Token ausente o inválido.
 *       403:
 *         description: Cuenta desactivada, la cita no está dentro del alcance del rol, o un cliente intenta cancelar con menos de 8 horas de anticipación.
 *       404:
 *         description: Cita no encontrada.
 *       409:
 *         description: La cita ya no se puede cancelar (estado distinto de scheduled / rescheduled o ya inició).
 *       500:
 *         description: Error interno del servidor.
 */
router.put('/appointments/:id/cancel', cancel);

/**
 * @swagger
 * /api/appointments/{id}/check-in:
 *   put:
 *     summary: Registra el check-in de una cita
 *     tags: [Appointments]
 *     description: |
 *       Registra la llegada del cliente a su cita (`status` pasa a `checked_in` y se guarda `checkedInAt`; `scheduledStart` y `scheduledEnd` no cambian).
 *       Una vez en `checked_in`, la cita deja de ser editable y cancelable. Requiere token JWT.
 *       Permisos por rol:
 *       - client: no permitido (403).
 *       - receptionist: citas de la sucursal donde trabaja.
 *       - manager: citas de las sucursales que administra.
 *       Reglas:
 *       - Solo aplica a citas en estado `scheduled` o `rescheduled`; cualquier otro estado (incluido `checked_in`) responde 409.
 *       - Ventana de check-in: desde `scheduledStart - 15 min` hasta antes de `scheduledStart + 10 min` (`[scheduledStart - 15 min, scheduledStart + 10 min)`).
 *         Antes de `scheduledStart - 15 min` responde 409 (demasiado pronto) y a partir de `scheduledStart + 10 min` responde 409 (ventana expirada), aunque el job de no-show aún no haya corrido.
 *       - Check-in anticipado (`[scheduledStart - 15 min, scheduledStart)`): solo se permite si el mismo barbero no tiene otra cita `scheduled`, `rescheduled` o `checked_in`
 *         que se traslape con `[scheduledStart - 15 min, scheduledStart)`. Citas en `cancelled`, `no_show` o `completed` y citas de otros barberos no bloquean.
 *       - Desde `scheduledStart` (`[scheduledStart, scheduledStart + 10 min)`) no aplica la condición del slot previo del barbero.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *         description: Id de la cita.
 *     responses:
 *       200:
 *         description: Check-in registrado. `data` tiene la misma forma que la respuesta de `PUT /api/appointments/{id}/cancel`.
 *       400:
 *         description: Id con formato UUID inválido.
 *       401:
 *         description: Token ausente o inválido.
 *       403:
 *         description: Cuenta desactivada, el rol `client` intenta hacer check-in o el personal actúa fuera de sus sucursales.
 *       404:
 *         description: Cita no encontrada.
 *       409:
 *         description: Estado inválido, fuera de la ventana de check-in (muy pronto o expirada) o barbero ocupado en el slot previo durante check-in anticipado.
 *       500:
 *         description: Error interno del servidor.
 */
router.put('/appointments/:id/check-in', checkIn);

/**
 * @swagger
 * /api/appointments/{id}/no-show:
 *   put:
 *     summary: Marca una cita como no-show
 *     tags: [Appointments]
 *     description: |
 *       Permite únicamente a la recepción de la sucursal marcar como no-show desde `scheduledStart`.
 *       Solo aplica a citas `scheduled` o `rescheduled` que no sean walk-ins. El job automático conserva su
 *       tolerancia de 10 minutos. La transición es atómica; si la cita ya cambió de estado, responde 409.
 *       Si la cita canjeaba recompensa, el trigger de base de datos reinicia el contador de lealtad del cliente.
 *       Requiere token JWT.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *         description: Id de la cita.
 *     responses:
 *       200:
 *         description: Cita actualizada con estado `no_show`.
 *       400:
 *         description: Id con formato UUID inválido.
 *       401:
 *         description: Token ausente o inválido.
 *       403:
 *         description: El usuario no es recepcionista de la sucursal de la cita.
 *       404:
 *         description: Cita no encontrada.
 *       409:
 *         description: La cita no es elegible, es un walk-in o ya cambió de estado.
 *       500:
 *         description: Error interno del servidor.
 */
router.put('/appointments/:id/no-show', markNoShow);

/**
 * @swagger
 * /api/appointments/{id}/complete:
 *   put:
 *     summary: Marca una cita en curso como completada
 *     tags: [Appointments]
 *     description: |
 *       Permite únicamente a la recepción de la sucursal marcar como `completed` una cita en estado `checked_in`,
 *       sin esperar a `scheduledEnd`. `completedAt` toma la hora actual del servidor; `scheduledStart` y `scheduledEnd` no cambian.
 *       Si no se completa manualmente, el job automático la completa al llegar `scheduledEnd` (con `completedAt = scheduledEnd`).
 *       La transición es atómica; si la cita ya cambió de estado (p. ej. el job la completó antes), responde 409.
 *       El trigger de lealtad de la base de datos actualiza el contador del cliente registrado. Requiere token JWT.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *         description: Id de la cita.
 *     responses:
 *       200:
 *         description: Cita completada. `data` tiene la misma forma que la respuesta de `PUT /api/appointments/{id}/cancel`.
 *       400:
 *         description: Id con formato UUID inválido.
 *       401:
 *         description: Token ausente o inválido.
 *       403:
 *         description: El usuario no es recepcionista de la sucursal de la cita.
 *       404:
 *         description: Cita no encontrada.
 *       409:
 *         description: La cita no está en `checked_in` o ya cambió de estado.
 *       500:
 *         description: Error interno del servidor.
 */
router.put('/appointments/:id/complete', complete);

export default router;
