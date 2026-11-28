import { Router } from 'express';
import { list, getById, create, update, remove } from '../controllers/shopController.js';
import { listByShop } from '../controllers/barberController.js';
import { listByShop as listReceptionistsByShop } from '../controllers/receptionistController.js';
import { getAvailability, getNextAvailability } from '../controllers/availabilitySlotController.js';

const router = Router();

/**
 * @swagger
 * /api/shops:
 *   get:
 *     summary: Obtiene la lista de sucursales
 *     tags: [Shops]
 *     description: Retorna un listado con las sucursales ordenadas alfabéticamente. Por defecto devuelve solo las activas. Si se incluye el parámetro `includeInactive=true`, retorna todas las sucursales.
 *     parameters:
 *       - in: query
 *         name: includeInactive
 *         required: false
 *         schema:
 *           type: boolean
 *           example: false
 *         description: Si es true, incluye sucursales inactivas en el listado.
 *     responses:
 *       200:
 *         description: Éxito. `data` contiene el arreglo de sucursales.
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
 *                       name: { type: string }
 *                       street: { type: string, nullable: true }
 *                       postalCode: { type: string, nullable: true }
 *                       number: { type: string, nullable: true }
 *                       phone: { type: string, nullable: true }
 *                       isActive: { type: boolean }
 *                       createdAt: { type: string, format: date-time }
 *                       updatedAt: { type: string, format: date-time }
 *                 message: { type: string, example: Active shops retrieved successfully }
 *                 error: { nullable: true, example: null }
 *       500:
 *         description: Error interno del servidor.
 */
router.get('/shops', list);

/**
 * @swagger
 * /api/shops:
 *   post:
 *     summary: Registra una nueva sucursal
 *     tags: [Shops]
 *     description: Permite a un administrador o manager registrar una nueva sucursal en el sistema. Requiere token JWT en el header `Authorization`.
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name]
 *             properties:
 *               name:
 *                 type: string
 *                 maxLength: 50
 *                 example: Sucursal Centro
 *               street:
 *                 type: string
 *                 maxLength: 50
 *                 nullable: true
 *                 example: Av. Hidalgo
 *               postalCode:
 *                 type: string
 *                 minLength: 5
 *                 maxLength: 5
 *                 nullable: true
 *                 example: "44100"
 *               number:
 *                 type: string
 *                 maxLength: 4
 *                 nullable: true
 *                 example: "123"
 *               phone:
 *                 type: string
 *                 minLength: 10
 *                 maxLength: 10
 *                 nullable: true
 *                 example: "3312345678"
 *               managerId:
 *                 type: string
 *                 format: uuid
 *                 description: ID del manager asignado. Si se omite, se asigna el manager del token.
 *               isActive:
 *                 type: boolean
 *                 default: true
 *     responses:
 *       201:
 *         description: Sucursal creada exitosamente.
 *       400:
 *         description: Error de validación en los campos proporcionados.
 *       401:
 *         description: Token ausente o inválido.
 *       403:
 *         description: Prohibido. El usuario no tiene rol de manager o su cuenta está desactivada.
 *       404:
 *         description: El manager asignado no existe o está desactivado.
 *       409:
 *         description: El nombre de la sucursal ya se encuentra en uso.
 *       500:
 *         description: Error interno del servidor.
 */
router.post('/shops', create);

/**
 * @swagger
 * /api/shops/{id}:
 *   get:
 *     summary: Obtiene los detalles de una sucursal específica
 *     tags: [Shops]
 *     description: Recupera la información de una sucursal activa según su ID. Si la sucursal está inactiva o no existe, retorna 404. Endpoint público.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID único de la sucursal.
 *     responses:
 *       200:
 *         description: Éxito. `data` contiene la información de la sucursal.
 *       400:
 *         description: Error de validación (el ID no es un UUID válido).
 *       404:
 *         description: Sucursal no encontrada o inactiva.
 *       500:
 *         description: Error interno del servidor.
 */
router.get('/shops/:id', getById);

/**
 * @swagger
 * /api/shops/{id}:
 *   put:
 *     summary: Edita una sucursal existente
 *     tags: [Shops]
 *     description: Actualiza los campos especificados de una sucursal. Requiere token de manager.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID único de la sucursal a editar.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 maxLength: 50
 *               street:
 *                 type: string
 *                 maxLength: 50
 *                 nullable: true
 *               postalCode:
 *                 type: string
 *                 minLength: 5
 *                 maxLength: 5
 *                 nullable: true
 *               number:
 *                 type: string
 *                 maxLength: 4
 *                 nullable: true
 *               phone:
 *                 type: string
 *                 minLength: 10
 *                 maxLength: 10
 *                 nullable: true
 *               managerId:
 *                 type: string
 *                 format: uuid
 *               isActive:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Sucursal actualizada correctamente.
 *       400:
 *         description: Error de validación o ningún campo proporcionado.
 *       401:
 *         description: Token ausente o inválido.
 *       403:
 *         description: No autorizado.
 *       404:
 *         description: Sucursal o manager asignado no encontrado.
 *       409:
 *         description: El nombre de la sucursal ya pertenece a otra tienda.
 *       500:
 *         description: Error interno del servidor.
 */
router.put('/shops/:id', update);

/**
 * @swagger
 * /api/shops/{id}:
 *   delete:
 *     summary: Elimina lógicamente una sucursal
 *     tags: [Shops]
 *     description: Realiza un borrado lógico de la sucursal estableciendo su campo `is_active` en false. No elimina físicamente la fila en base de datos para preservar la integridad de datos históricos. Requiere token de manager.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID único de la sucursal a eliminar.
 *     responses:
 *       200:
 *         description: Sucursal eliminada lógicamente con éxito.
 *       400:
 *         description: Error de validación (ID no es UUID válido).
 *       401:
 *         description: Token ausente o inválido.
 *       403:
 *         description: No autorizado.
 *       404:
 *         description: Sucursal no encontrada.
 *       500:
 *         description: Error interno del servidor.
 */
router.delete('/shops/:id', remove);

/**
 * @swagger
 * /api/shops/{id}/barbers:
 *   get:
 *     summary: Obtiene los barberos disponibles en una sucursal específica
 *     tags: [Shops, Barbers]
 *     description: Endpoint público (el token JWT es opcional). Los datos devueltos dependen del rol del solicitante. Usuarios no registrados y clientes reciben solo la vista pública (`id`, `firstName`, `lastName`, `shopId`, `shiftId`, `bio`) de los barberos que no están dados de baja y aceptan reservas. El personal (gerentes y recepcionistas) recibe el perfil completo (además `email`, `phone`, `birthDate`, `gender`, `isAcceptingBookings`, `deletedAt`, `createdAt`, `updatedAt`) de todos los barberos no dados de baja, incluidos los que no aceptan reservas; con `includeInactive=true` también los dados de baja. `includeInactive` se ignora para quien no sea personal.
 *     security:
 *       - {}
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID único de la sucursal.
 *       - in: query
 *         name: includeInactive
 *         required: false
 *         schema:
 *           type: boolean
 *           default: false
 *         description: Solo personal. Si es `true`, incluye también a los barberos dados de baja.
 *     responses:
 *       200:
 *         description: Éxito. `data` contiene el arreglo de barberos (puede estar vacío `[]` si la sucursal existe pero no tiene barberos). Los campos "solo personal" únicamente se incluyen para gerentes y recepcionistas.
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
 *                       firstName: { type: string, example: "Juan" }
 *                       lastName: { type: string, example: "Pérez" }
 *                       shopId: { type: string, format: uuid }
 *                       shiftId: { type: string, format: uuid }
 *                       bio: { type: string, nullable: true }
 *                       email: { type: string, format: email, nullable: true, description: Solo personal }
 *                       phone: { type: string, nullable: true, description: Solo personal }
 *                       birthDate: { type: string, format: date, description: Solo personal }
 *                       gender: { type: string, description: Solo personal }
 *                       isAcceptingBookings: { type: boolean, description: Solo personal }
 *                       deletedAt: { type: string, format: date-time, nullable: true, description: Solo personal }
 *                       createdAt: { type: string, format: date-time, description: Solo personal }
 *                       updatedAt: { type: string, format: date-time, description: Solo personal }
 *                 message: { type: string, example: Barbers retrieved successfully }
 *                 error: { type: array, items: { type: string }, nullable: true, example: null }
 *       400:
 *         description: Error de validación (el ID no es un UUID válido).
 *       401:
 *         description: Se envió un token JWT inválido o expirado.
 *       404:
 *         description: La sucursal especificada no existe.
 *       500:
 *         description: Error interno del servidor.
 */
router.get('/shops/:id/barbers', listByShop);

/**
 * @swagger
 * /api/shops/{id}/receptionists:
 *   get:
 *     summary: Obtiene los recepcionistas de una sucursal
 *     tags: [Shops, Receptionists]
 *     security:
 *       - bearerAuth: []
 *     description: Retorna los recepcionistas no dados de baja de la sucursal, ordenados por nombre; con `includeInactive=true` también los dados de baja. Requiere rol de 'manager' y que la sucursal sea una que el gerente administra. Una sucursal sin recepcionistas devuelve un arreglo vacío.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID único de la sucursal.
 *       - in: query
 *         name: includeInactive
 *         required: false
 *         schema:
 *           type: boolean
 *           default: false
 *         description: Si es `true`, incluye también a los recepcionistas dados de baja.
 *     responses:
 *       200:
 *         description: Éxito. `data` contiene el arreglo de recepcionistas (puede estar vacío `[]`).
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
 *                       userId: { type: string, format: uuid }
 *                       shopId: { type: string, format: uuid }
 *                       shiftId: { type: string, format: uuid }
 *                       firstName: { type: string, example: "Misato" }
 *                       lastName: { type: string, example: "Katsuragi" }
 *                       email: { type: string, format: email }
 *                       phone: { type: string, nullable: true }
 *                       birthDate: { type: string, format: date }
 *                       gender: { type: string }
 *                       deletedAt: { type: string, format: date-time, nullable: true }
 *                       createdAt: { type: string, format: date-time }
 *                       updatedAt: { type: string, format: date-time }
 *                 message: { type: string, example: Receptionists retrieved successfully }
 *                 error: { type: array, items: { type: string }, nullable: true, example: null }
 *       400:
 *         description: Error de validación (el ID no es un UUID válido).
 *       401:
 *         description: No autorizado.
 *       403:
 *         description: Prohibido. Solo un manager puede consultar recepcionistas y únicamente los de sus sucursales.
 *       404:
 *         description: La sucursal especificada no existe.
 *       500:
 *         description: Error interno del servidor.
 */
router.get('/shops/:id/receptionists', listReceptionistsByShop);

/**
 * @swagger
 * /api/shops/{id}/availability:
 *   get:
 *     summary: Consulta los horarios disponibles por barbero para una sucursal, fecha y servicios
 *     tags: [Shops, Availability, Appointments]
 *     description: |
 *       Calcula los horarios de inicio agendables por cada barbero elegible de la sucursal para uno o más servicios en una fecha determinada;
 *       la duración considerada es la suma de las duraciones de los servicios.
 *       Son elegibles los barberos que no están dados de baja y aceptan reservas (`is_accepting_bookings = true`), con la excepción que se
 *       describe abajo para `excludeAppointmentId`.
 *       **Sin `excludeAppointmentId`**: endpoint público, no requiere token JWT.
 *       **Con `excludeAppointmentId`**: la cita indicada se excluye del cálculo de ocupación, mostrando los horarios que estarían libres si esa
 *       cita se moviera. Esto permite reagendar una cita sin que su propio horario actual la bloquee. En este modo:
 *       - Se **exige** token JWT (sin token → 401).
 *       - La cita debe existir (si no → 404).
 *       - Se valida que el solicitante tenga permiso para editar esa cita, con las mismas reglas de alcance por rol que `PUT /api/appointments/{id}`:
 *         client solo su propia cita; receptionist solo citas de su sucursal; manager solo citas de las sucursales que administra (sin permiso → 403).
 *       - La cita debe pertenecer a la sucursal `{id}` (si no → 422). Esta validación ocurre después de la de permiso, para no revelar
 *         a qué sucursal pertenece una cita ajena.
 *       - Los servicios que ya forman parte de la cita se aceptan aunque se hayan desactivado después de agendarla, y cuentan con su
 *         duración original (`duration_minutes_at_booking`); los servicios nuevos deben existir y estar activos (si no → 404).
 *       - La respuesta incluye al barbero asignado a la cita aunque ya no acepte reservas (`is_accepting_bookings = false`), siempre que no
 *         esté dado de baja y siga en la sucursal `{id}`, para que la cita pueda conservarlo al editarse o reprogramarse. Como cualquier otro
 *         barbero, puede venir con `startTimes` vacío. Los demás barberos que no aceptan reservas siguen sin aparecer.
 *
 *       Con `excludeAppointmentId` este endpoint solo garantiza la **ocupación**: los horarios devueltos no chocan con ninguna otra cita
 *       del barbero, con las mismas reglas que usa `PUT /api/appointments/{id}` para la misma cita, barbero y servicios. **No** valida las
 *       demás reglas de edición del PUT, que puede rechazar un horario devuelto aquí cuando:
 *       - la cita no está en `scheduled` o `rescheduled`, o ya empezó (409);
 *       - el solicitante es client y faltan menos de 8 horas para la cita (403);
 *       - la nueva fecha cae más de 30 días después de la fecha en que se agendó la cita (422).
 *     security:
 *       - {}
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID único de la sucursal.
 *       - in: query
 *         name: date
 *         required: true
 *         schema:
 *           type: string
 *           format: date
 *           example: "2026-10-15"
 *         description: Fecha a consultar en formato YYYY-MM-DD (no puede ser anterior a hoy).
 *       - in: query
 *         name: serviceIds
 *         required: true
 *         style: form
 *         explode: true
 *         schema:
 *           type: array
 *           items:
 *             type: string
 *             format: uuid
 *         description: IDs de los servicios que se desean agendar, sin repetir. Se repite el parámetro (?serviceIds=a&serviceIds=b) o se separan por comas (?serviceIds=a,b).
 *       - in: query
 *         name: excludeAppointmentId
 *         required: false
 *         schema:
 *           type: string
 *           format: uuid
 *         description: |
 *           ID de la cita que se está reagendando. Si se envía, esa cita no cuenta como ocupada al calcular
 *           la disponibilidad. Requiere token JWT; sin token responde 401. El solicitante debe poder editar
 *           la cita (mismas reglas de alcance que `PUT /api/appointments/{id}`); sin permiso responde 403.
 *           La cita debe existir (404) y pertenecer a la sucursal `{id}` (422).
 *     responses:
 *       200:
 *         description: Éxito. Retorna los slots de inicio disponibles agrupados por barbero.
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
 *                       barberId:
 *                         type: string
 *                         format: uuid
 *                       startTimes:
 *                         type: array
 *                         items:
 *                           type: string
 *                           format: date-time
 *                 message:
 *                   type: string
 *                   example: Available slots retrieved successfully
 *                 error:
 *                   nullable: true
 *                   example: null
 *       400:
 *         description: Error de validación (fecha inválida o pasada, serviceIds faltante, inválido o con repetidos, id de sucursal inválido, excludeAppointmentId no es UUID).
 *       401:
 *         description: Token ausente o inválido. Se requiere cuando se envía `excludeAppointmentId`.
 *       403:
 *         description: El solicitante no tiene permiso para editar la cita indicada en `excludeAppointmentId`.
 *       404:
 *         description: Sucursal no encontrada/inactiva, algún servicio no encontrado/inactivo (salvo los que ya pertenecen a la cita indicada en `excludeAppointmentId`), o la cita indicada en `excludeAppointmentId` no existe.
 *       422:
 *         description: La cita indicada en `excludeAppointmentId` no pertenece a la sucursal `{id}`.
 *       500:
 *         description: Error interno del servidor.
 */
router.get('/shops/:id/availability', getAvailability);

/**
 * @swagger
 * /api/shops/{id}/availability/next:
 *   get:
 *     summary: Consulta el próximo slot disponible de hoy de cada barbero de la sucursal (apoyo al walk-in)
 *     tags: [Shops, Availability, Appointments]
 *     description: |
 *       Apoya el flujo "Registrar servicio sin cita": devuelve el slot disponible más próximo de **cada** barbero de la sucursal
 *       que pueda dar los servicios indicados, ordenado por `startTime` ascendente. No hay desempate automático: el staff comunica
 *       las opciones al cliente y éste elige barbero y hora.
 *       - Solo se consideran slots del **día actual** (zona horaria del negocio, `BUSINESS_TIMEZONE`); no se devuelven horas ya pasadas.
 *       - Se calcula con las mismas reglas que `GET /api/shops/{id}/availability` (turno del barbero, `is_accepting_bookings`,
 *         días abiertos lunes a sábado y citas `scheduled`, `rescheduled` y `checked_in`); cada `startTime` es el primero de los
 *         `startTimes` que ese endpoint devuelve hoy para el barbero, por lo que es aceptado por `POST /api/appointments` con ese
 *         barbero y esos mismos servicios.
 *       - **Barbero sin slot restante hoy: se omite de la lista.** Si a ningún barbero le queda disponibilidad hoy (p. ej. domingo
 *         o ya terminaron los turnos), responde 200 con una lista vacía.
 *       - Solo personal de la sucursal: el recepcionista que trabaja en ella o el manager que la administra.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID único de la sucursal.
 *       - in: query
 *         name: serviceIds
 *         required: true
 *         style: form
 *         explode: true
 *         schema:
 *           type: array
 *           items:
 *             type: string
 *             format: uuid
 *         description: IDs de los servicios del walk-in, sin repetir. Se repite el parámetro (?serviceIds=a&serviceIds=b) o se separan por comas (?serviceIds=a,b).
 *     responses:
 *       200:
 *         description: Éxito. Retorna el próximo slot de hoy por barbero, ordenado por hora; lista vacía si no queda disponibilidad hoy.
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
 *                       barberId:
 *                         type: string
 *                         format: uuid
 *                       barberName:
 *                         type: string
 *                         example: Juan Pérez
 *                       startTime:
 *                         type: string
 *                         format: date-time
 *                 message:
 *                   type: string
 *                   example: Next available slots retrieved successfully
 *                 error:
 *                   nullable: true
 *                   example: null
 *       400:
 *         description: Error de validación (id de sucursal inválido, serviceIds faltante, inválido o con repetidos).
 *       401:
 *         description: Token ausente o inválido.
 *       403:
 *         description: El solicitante es cliente, o es personal de otra sucursal.
 *       404:
 *         description: Sucursal no encontrada/inactiva, o algún servicio no encontrado/inactivo.
 *       500:
 *         description: Error interno del servidor.
 */
router.get('/shops/:id/availability/next', getNextAvailability);

export default router;
