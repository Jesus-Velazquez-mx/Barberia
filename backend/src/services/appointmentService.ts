import { ApiError, ApiErrorCode } from '../errors/ApiError.js';
import {
    cancelAppointmentById,
    checkInAppointmentById,
    createAppointmentWithServices,
    getAppointmentById,
    getAppointments,
    getServicesByAppointmentIds,
    updateAppointmentWithServices,
    markAppointmentAsNoShow,
    markAppointmentAsNoShowById,
    autoCheckInWalkInAppointments,
    completeAppointmentById,
    completeCheckedInAppointments
} from '../repositories/appointmentRepository.js';
import { getShopById, getShopIdsByManagerId } from '../repositories/shopRepository.js';
import { getAppointmentBarbersById, getBarberById } from '../repositories/barberRepository.js';
import { getAppointmentClientsById, getClientByUserId } from '../repositories/clientRepository.js';
import { getReceptionistByUserId } from '../repositories/receptionistRepository.js';
import { getAllShifts } from '../repositories/shiftRepository.js';
import {
    getAvailableSlots,
    getBookableServices,
    MAX_BOOKING_DAYS_AHEAD,
    SLOT_STEP_MINUTES,
} from './availabilityService.js';
import {
    canCheckInAppointment,
    canCompleteAppointment,
    canMarkAppointmentNoShow,
    canCreateAppointment,
    canEditAppointment,
    canManageShopWalkIns,
    canViewAppointment,
    canViewShopAppointments,
    isWithinClientEditCutoff,
} from './userPermissions.js';
import { isUserSessionValid } from '../utils/userSession.js';
import { toAppointmentResponse, toClientAppointmentResponse } from '../utils/appointmentMapper.js';
import { getBusinessDayStart, getBusinessToday, timeToMinutes, toBusinessWallClockMs } from '../utils/businessTime.js';
import type { AppointmentListFilters } from '../repositories/appointmentRepository.js';
import type { Appointment } from '../types/entities/appointment.interface.js';
import type { AppointmentService } from '../types/entities/appointmentService.interface.js';
import type {
    CancelAppointmentRequest,
    CreateAppointmentRequest,
    ListAppointmentsQuery,
    UpdateAppointmentRequest,
} from '../types/dto/appointmentRequest.interface.js';
import type {
    AppointmentBarber,
    AppointmentResponse,
    ClientAppointmentResponse,
} from '../types/dto/appointmentResponse.interface.js';

const MS_PER_MINUTE = 60_000;
const MS_PER_DAY = 24 * 60 * MS_PER_MINUTE;
export const NO_SHOW_GRACE_MINUTES = 10;
// Días que cubre la ventana por defecto, hoy incluido: hasta el último día que availabilityService deja agendar.
const DEFAULT_WINDOW_DAYS = MAX_BOOKING_DAYS_AHEAD + 1;
const MAX_WINDOW_DAYS = 366;

/** Barbero que acompaña a la respuesta de una cita, aunque esté pausado o dado de baja. */
const getResponseBarber = async (barberId: string): Promise<AppointmentBarber | null> => {
    const [barber] = await getAppointmentBarbersById([barberId]);
    return barber ?? null;
};

/**
 * Agenda una nueva cita para un cliente registrado o un invitado.
 * Discrimina por rol con canCreateAppointment y solo acepta un horario que
 * GET /shops/:id/availability ofrecería para ese barbero y esos servicios.
 */
export const registerAppointment = async (
    data: CreateAppointmentRequest,
    token: string
): Promise<AppointmentResponse | ClientAppointmentResponse> => {
    const performer = await isUserSessionValid(token);

    const isWalkIn = data.isWalkIn ?? false;
    if (isWalkIn && performer.role === 'client') {
        throw new ApiError(ApiErrorCode.FORBIDDEN, 'Clients cannot create walk-in appointments');
    }

    // Un cliente que no indica a quién agenda, agenda para sí mismo.
    const clientId = data.guestClientName
        ? null
        : (data.clientId ?? (performer.role === 'client' ? performer.id : null));
    if (clientId === null && !data.guestClientName) {
        throw new ApiError(ApiErrorCode.INVALID_INPUT, 'Either clientId or guestClientName is required');
    }

    // Un barbero pertenece a una sola sucursal, así que shopId se deriva de barberId
    // en vez de pedirse por separado (y poder no coincidir con la del barbero).
    const barber = await getBarberById(data.barberId);
    if (!barber) {
        throw new ApiError(ApiErrorCode.NOT_FOUND, 'Barber not found');
    }

    const shop = await getShopById(barber.shop_id);
    if (!shop || !shop.is_active) {
        throw new ApiError(ApiErrorCode.NOT_FOUND, 'Shop not found or is inactive');
    }

    const receptionistShopId =
        performer.role === 'receptionist' ? ((await getReceptionistByUserId(performer.id))?.shop_id ?? null) : null;

    if (
        !canCreateAppointment(
            performer,
            { clientId, shopId: shop.id, shopManagerId: shop.manager_id },
            receptionistShopId
        )
    ) {
        throw new ApiError(ApiErrorCode.FORBIDDEN, 'Not authorized to create this appointment');
    }

    if (
        isWalkIn &&
        !canManageShopWalkIns(performer, { shopId: shop.id, shopManagerId: shop.manager_id }, receptionistShopId)
    ) {
        throw new ApiError(ApiErrorCode.FORBIDDEN, 'Not authorized to manage walk-ins of this shop');
    }

    if (clientId !== null && !(await getClientByUserId(clientId))) {
        throw new ApiError(ApiErrorCode.NOT_FOUND, 'Client not found');
    }

    const scheduledStart = new Date(data.scheduledStart);

    if (isWalkIn) {
        const appointmentDay = getBusinessToday(scheduledStart.getTime());
        const today = getBusinessToday();
        if (appointmentDay !== today) {
            throw new ApiError(
                ApiErrorCode.BAD_REQUEST,
                'Walk-in appointments must be scheduled for the current business day'
            );
        }
    }
    const startIso = scheduledStart.toISOString();
    const availability = await getAvailableSlots({
        shopId: shop.id,
        date: getBusinessToday(scheduledStart.getTime()),
        serviceIds: data.serviceIds,
    });
    const barberSlots = availability.find((b) => b.barberId === data.barberId);
    if (!barberSlots) {
        throw new ApiError(ApiErrorCode.NOT_FOUND, 'Barber not found or is not accepting bookings at this shop');
    }
    if (!barberSlots.startTimes.includes(startIso)) {
        // En un walk-in se distingue el horario que ya pasó del que está ocupado, siempre con el reloj del servidor.
        // Se evalúa después de calcular la disponibilidad para cubrir un horario que venza mientras se calcula.
        if (isWalkIn && scheduledStart.getTime() < Date.now()) {
            throw new ApiError(ApiErrorCode.CONFLICT, 'Selected time slot has already passed');
        }
        throw new ApiError(ApiErrorCode.CONFLICT, 'Selected time slot is not available');
    }

    // getAvailableSlots ya confirmó que existen y están activos.
    const services = await getBookableServices(data.serviceIds);
    const durationMinutes = services.reduce((sum, s) => sum + s.duration_minutes, 0);

    const { appointment, services: bookedServices } = await createAppointmentWithServices({
        shopId: shop.id,
        barberId: data.barberId,
        clientId,
        guestClientName: data.guestClientName ?? null,
        scheduledStart,
        scheduledEnd: new Date(scheduledStart.getTime() + durationMinutes * MS_PER_MINUTE),
        notes: data.notes ?? null,
        isWalkIn,
        services: services.map((s) => ({
            serviceId: s.id,
            priceAtBooking: s.price,
            durationMinutesAtBooking: s.duration_minutes,
        })),
    });

    const responseBarber = await getResponseBarber(appointment.barber_id);

    if (performer.role === 'client') {
        return toClientAppointmentResponse(appointment, bookedServices, responseBarber);
    }

    const [client] = await getAppointmentClientsById(clientId !== null ? [clientId] : []);
    return toAppointmentResponse(appointment, bookedServices, responseBarber, client ?? null);
};

/** Días después de la fecha en que se agendó dentro de los cuales se puede reprogramar una cita. */
const RESCHEDULE_WINDOW_DAYS = 30;

type SessionPerformer = Awaited<ReturnType<typeof isUserSessionValid>>;

/**
 * Valida la sesión, que la cita exista (404) y que el solicitante tenga alcance para editarla según su rol (403).
 * Es la única fuente de las reglas de alcance de PUT /appointments/:id; la usan editar, cancelar y la disponibilidad
 * con excludeAppointmentId, para que no se desincronicen.
 */
const loadAppointmentInEditScope = async (
    appointmentId: string,
    token: string,
    action: string
): Promise<{ performer: SessionPerformer; appointment: Appointment }> => {
    const performer = await isUserSessionValid(token);

    const appointment = await getAppointmentById(appointmentId);
    if (!appointment) {
        throw new ApiError(ApiErrorCode.NOT_FOUND, 'Appointment not found');
    }

    const shop = await getShopById(appointment.shop_id);
    if (!shop) {
        throw new ApiError(ApiErrorCode.NOT_FOUND, 'Shop not found');
    }

    const receptionistShopId =
        performer.role === 'receptionist' ? ((await getReceptionistByUserId(performer.id))?.shop_id ?? null) : null;

    // Editar y cancelar comparten el mismo alcance por rol.
    if (
        !canEditAppointment(
            performer,
            { clientId: appointment.client_id, shopId: appointment.shop_id, shopManagerId: shop.manager_id },
            receptionistShopId
        )
    ) {
        throw new ApiError(ApiErrorCode.FORBIDDEN, `Not authorized to ${action} this appointment`);
    }

    return { performer, appointment };
};

/**
 * GET /shops/:id/availability con excludeAppointmentId: exige que el solicitante pueda editar la cita (mismas
 * reglas de alcance que PUT /appointments/:id) y que la cita sea de la sucursal consultada. El alcance (403) se
 * valida antes que la sucursal (422) para no revelar a qué sucursal pertenece una cita ajena.
 */
export const assertCanExcludeAppointmentFromAvailability = async (
    appointmentId: string,
    token: string,
    shopId: string
): Promise<void> => {
    const { appointment } = await loadAppointmentInEditScope(appointmentId, token, 'exclude');
    if (appointment.shop_id !== shopId) {
        throw new ApiError(ApiErrorCode.INVALID_INPUT, 'The appointment does not belong to the requested shop');
    }
};

/**
 * GET /shops/:id/availability/next: valida la sesión (401) y que el solicitante sea personal de la sucursal (403).
 * Los clientes se rechazan antes de consultar la sucursal; una sucursal inexistente responde 404.
 */
export const assertCanManageShopWalkIns = async (shopId: string, token: string): Promise<void> => {
    const performer = await isUserSessionValid(token);
    if (performer.role === 'client') {
        throw new ApiError(ApiErrorCode.FORBIDDEN, 'Not authorized to manage walk-ins of this shop');
    }

    const shop = await getShopById(shopId);
    if (!shop) {
        throw new ApiError(ApiErrorCode.NOT_FOUND, 'Shop not found');
    }

    const receptionistShopId =
        performer.role === 'receptionist' ? ((await getReceptionistByUserId(performer.id))?.shop_id ?? null) : null;

    if (!canManageShopWalkIns(performer, { shopId: shop.id, shopManagerId: shop.manager_id }, receptionistShopId)) {
        throw new ApiError(ApiErrorCode.FORBIDDEN, 'Not authorized to manage walk-ins of this shop');
    }
};

/**
 * Prólogo compartido por editar y cancelar: además del alcance (loadAppointmentInEditScope), valida el estado
 * (scheduled / rescheduled), que no haya empezado y el límite de 8 horas (solo clientes).
 */
const loadModifiableAppointment = async (
    appointmentId: string,
    token: string,
    action: 'edit' | 'cancel'
): Promise<{ performer: SessionPerformer; appointment: Appointment }> => {
    const { performer, appointment } = await loadAppointmentInEditScope(appointmentId, token, action);

    if (appointment.status !== 'scheduled' && appointment.status !== 'rescheduled') {
        throw new ApiError(
            ApiErrorCode.CONFLICT,
            `Only scheduled or rescheduled appointments can be ${action === 'edit' ? 'edited' : 'cancelled'}`
        );
    }

    const now = new Date();
    if (appointment.scheduled_start.getTime() <= now.getTime()) {
        throw new ApiError(
            ApiErrorCode.CONFLICT,
            `Only future appointments can be ${action === 'edit' ? 'edited' : 'cancelled'}`
        );
    }
    if (!isWithinClientEditCutoff(performer, appointment.scheduled_start, now)) {
        throw new ApiError(
            ApiErrorCode.FORBIDDEN,
            `Clients cannot ${action} an appointment less than 8 hours before it starts`
        );
    }

    return { performer, appointment };
};

/**
 * Edita una cita (horario, barbero, servicios y notas). El cliente, el invitado y la sucursal no cambian.
 * Valida rol y alcance, estado (scheduled / rescheduled), que la cita no haya empezado, el límite de 8 horas
 * (solo clientes), la ventana de 30 días desde que se agendó y la disponibilidad del barbero excluyendo la
 * propia cita. Cambiar horario o barbero la deja en `rescheduled`; editar solo servicios o notas conserva el estado.
 * En un walk-in la fecha y la hora no se pueden cambiar (sí se acepta reenviar la hora actual).
 */
export const updateAppointment = async (
    appointmentId: string,
    data: UpdateAppointmentRequest,
    token: string
): Promise<AppointmentResponse | ClientAppointmentResponse> => {
    const { performer, appointment } = await loadModifiableAppointment(appointmentId, token, 'edit');

    // Valores finales: lo que no se manda se conserva.
    const barberId = data.barberId ?? appointment.barber_id;
    const scheduledStart = data.scheduledStart ? new Date(data.scheduledStart) : appointment.scheduled_start;
    const barberChanged = barberId !== appointment.barber_id;
    const startChanged = scheduledStart.getTime() !== appointment.scheduled_start.getTime();
    const notes = data.notes !== undefined ? data.notes : appointment.notes;

    if (appointment.is_walk_in && startChanged) {
        throw new ApiError(
            ApiErrorCode.INVALID_INPUT,
            'Date and time of walk-in appointments cannot be modified'
        );
    }

    const barber = await getBarberById(barberId);
    if (!barber || barber.deleted_at !== null) {
        throw new ApiError(ApiErrorCode.NOT_FOUND, 'Barber not found');
    }
    if (barberChanged) {
        if (barber.shop_id !== appointment.shop_id) {
            throw new ApiError(ApiErrorCode.INVALID_INPUT, 'Barber must belong to the same shop as the appointment');
        }
        if (!barber.is_accepting_bookings) {
            throw new ApiError(ApiErrorCode.INVALID_INPUT, 'Barber is not accepting bookings');
        }
    }

    // Los servicios que ya estaban agendados conservan su snapshot (incluso si fueron desactivados);
    // solo los servicios nuevos se validan contra el catálogo activo.
    const currentServices = await getServicesByAppointmentIds([appointment.id]);
    let finalServices = currentServices.map((s) => ({
        serviceId: s.service_id,
        priceAtBooking: s.price_at_booking,
        durationMinutesAtBooking: s.duration_minutes_at_booking,
    }));
    if (data.serviceIds) {
        const currentById = new Map(finalServices.map((s) => [s.serviceId, s]));
        const addedServiceIds = data.serviceIds.filter((id) => !currentById.has(id));
        const addedCatalog = addedServiceIds.length > 0 ? await getBookableServices(addedServiceIds) : [];
        const addedById = new Map(
            addedCatalog.map((s) => [
                s.id,
                {
                    serviceId: s.id,
                    priceAtBooking: s.price,
                    durationMinutesAtBooking: s.duration_minutes,
                },
            ])
        );

        finalServices = data.serviceIds.map((id) => {
            const service = currentById.get(id) ?? addedById.get(id);
            if (!service) {
                throw new ApiError(ApiErrorCode.NOT_FOUND, 'Service not found or is inactive');
            }
            return service;
        });
    }
    const servicesChanged =
        data.serviceIds !== undefined &&
        (finalServices.length !== currentServices.length ||
            finalServices.some((s) => !currentServices.some((c) => c.service_id === s.serviceId)));
    // Si no se tocan los servicios, la duración es la que ya tenía la cita; si se reemplazan, la suma de los nuevos.
    const durationMs = data.serviceIds
        ? finalServices.reduce((sum, s) => sum + s.durationMinutesAtBooking, 0) * MS_PER_MINUTE
        : appointment.scheduled_end.getTime() - appointment.scheduled_start.getTime();
    const scheduledEnd = new Date(scheduledStart.getTime() + durationMs);

    if (startChanged) {
        // Ventana de reprogramación: desde que se agendó hasta 30 días después (días de calendario del negocio).
        // El piso lo cubre la disponibilidad (no acepta fechas pasadas); el techo se ancla en created_at, no en hoy.
        const bookedDayMs = Date.parse(`${getBusinessToday(appointment.created_at.getTime())}T00:00:00.000Z`);
        const newDayMs = Date.parse(`${getBusinessToday(scheduledStart.getTime())}T00:00:00.000Z`);
        if (newDayMs > bookedDayMs + RESCHEDULE_WINDOW_DAYS * MS_PER_DAY) {
            throw new ApiError(
                ApiErrorCode.INVALID_INPUT,
                `Appointments can only be rescheduled up to ${RESCHEDULE_WINDOW_DAYS} days after the booking date`
            );
        }
    }

    if (startChanged || barberChanged) {
        // Misma validación que al agendar, pero sin contar la cita que se edita como ocupada.
        const availability = await getAvailableSlots({
            shopId: appointment.shop_id,
            date: getBusinessToday(scheduledStart.getTime()),
            serviceIds: finalServices.map((s) => s.serviceId),
            excludeAppointmentId: appointment.id,
        });
        const barberSlots = availability.find((b) => b.barberId === barberId);
        if (!barberSlots) {
            throw new ApiError(ApiErrorCode.NOT_FOUND, 'Barber not found or is not accepting bookings at this shop');
        }
        if (!barberSlots.startTimes.includes(scheduledStart.toISOString())) {
            throw new ApiError(ApiErrorCode.CONFLICT, 'Selected time slot is not available');
        }
    } else if (servicesChanged) {
        // Mismo horario y barbero: el inicio original puede no caer en la rejilla de 15 min si las citas vecinas
        // cambiaron, así que no se exige; solo que la nueva duración no se salga del turno. Los traslapes los
        // valida la transacción con el candado del barbero.
        const shift = (await getAllShifts()).find((s) => s.id === barber.shift_id);
        const dayStartMs = Date.parse(`${getBusinessToday(scheduledStart.getTime())}T00:00:00.000Z`);
        const endMinutes = (toBusinessWallClockMs(scheduledEnd.getTime()) - dayStartMs) / MS_PER_MINUTE;
        if (!shift || endMinutes > timeToMinutes(shift.end_time)) {
            throw new ApiError(ApiErrorCode.CONFLICT, 'Selected services do not fit in the barber shift');
        }
    }

    const { appointment: updated, services } = await updateAppointmentWithServices({
        appointmentId: appointment.id,
        barberId,
        scheduledStart,
        scheduledEnd,
        notes,
        status: startChanged || barberChanged ? 'rescheduled' : appointment.status,
        services: finalServices,
    });

    const responseBarber = await getResponseBarber(updated.barber_id);

    if (performer.role === 'client') {
        return toClientAppointmentResponse(updated, services, responseBarber);
    }

    const [client] = await getAppointmentClientsById(updated.client_id !== null ? [updated.client_id] : []);
    return toAppointmentResponse(updated, services, responseBarber, client ?? null);
};

/**
 * Cancela una cita. Mismas reglas de rol, estado, cita futura y límite de 8 horas (solo clientes) que la edición.
 * No hay reembolsos ni límite de cancelaciones, y la recompensa del programa de lealtad se conserva al cancelar
 * (solo se pierde con no_show), por lo que aquí no hay lógica de recompensas. La cita cancelada deja de ocupar
 * agenda porque la disponibilidad solo considera scheduled / rescheduled / checked_in.
 */
export const cancelAppointment = async (
    appointmentId: string,
    data: CancelAppointmentRequest,
    token: string
): Promise<AppointmentResponse | ClientAppointmentResponse> => {
    const { performer, appointment } = await loadModifiableAppointment(appointmentId, token, 'cancel');

    const { appointment: cancelled, services } = await cancelAppointmentById(appointment.id, data.reason ?? null);

    const responseBarber = await getResponseBarber(cancelled.barber_id);

    if (performer.role === 'client') {
        return toClientAppointmentResponse(cancelled, services, responseBarber);
    }

    const [client] = await getAppointmentClientsById(cancelled.client_id !== null ? [cancelled.client_id] : []);
    return toAppointmentResponse(cancelled, services, responseBarber, client ?? null);
};

/**
 * Registra la llegada del cliente a su cita (check-in).
 * Solo recepción (de la sucursal de la cita) y gerentes (de las sucursales que administran).
 * Solo aplica para citas en estado `scheduled` o `rescheduled` dentro de la ventana
 * `[scheduled_start - SLOT_STEP_MINUTES, scheduled_start + NO_SHOW_GRACE_MINUTES)`.
 * Si se hace antes de `scheduled_start`, exige que el mismo barbero no tenga citas bloqueantes en el slot previo.
 */
export const checkInAppointment = async (appointmentId: string, token: string): Promise<AppointmentResponse> => {
    const performer = await isUserSessionValid(token);

    const appointment = await getAppointmentById(appointmentId);
    if (!appointment) {
        throw new ApiError(ApiErrorCode.NOT_FOUND, 'Appointment not found');
    }

    const shop = await getShopById(appointment.shop_id);
    if (!shop) {
        throw new ApiError(ApiErrorCode.NOT_FOUND, 'Shop not found');
    }

    const receptionistShopId =
        performer.role === 'receptionist' ? ((await getReceptionistByUserId(performer.id))?.shop_id ?? null) : null;

    if (
        !canCheckInAppointment(
            performer,
            { shopId: appointment.shop_id, shopManagerId: shop.manager_id },
            receptionistShopId
        )
    ) {
        throw new ApiError(ApiErrorCode.FORBIDDEN, 'Not authorized to check in this appointment');
    }

    // La validación de estado y ventana se ejecuta dentro de la transacción, sobre la cita ya bloqueada,
    // para no usar datos obsoletos si una edición concurrente cambia barbero u horario.
    const { appointment: checkedIn, services } = await checkInAppointmentById(appointment.id, (locked) => {
        if (locked.status !== 'scheduled' && locked.status !== 'rescheduled') {
            throw new ApiError(ApiErrorCode.CONFLICT, 'Only scheduled or rescheduled appointments can be checked in');
        }

        const now = Date.now();
        const startMs = locked.scheduled_start.getTime();
        const earlyWindowStartMs = startMs - SLOT_STEP_MINUTES * MS_PER_MINUTE;
        const lateCutoffMs = startMs + NO_SHOW_GRACE_MINUTES * MS_PER_MINUTE;

        if (now < earlyWindowStartMs) {
            throw new ApiError(
                ApiErrorCode.CONFLICT,
                'Too early to check in; check-in opens 15 minutes before the scheduled start'
            );
        }
        if (now >= lateCutoffMs) {
            throw new ApiError(ApiErrorCode.CONFLICT, 'Check-in window has expired (10 minutes after scheduled start)');
        }

        return now < startMs ? { from: new Date(earlyWindowStartMs), to: locked.scheduled_start } : null;
    });

    const [client] = await getAppointmentClientsById(checkedIn.client_id !== null ? [checkedIn.client_id] : []);
    return toAppointmentResponse(checkedIn, services, await getResponseBarber(checkedIn.barber_id), client ?? null);
};

/**
 * Rango de búsqueda por inicio programado. Sin from ni to: hoy 00:00 hasta el último día agendable
 * (hoy + MAX_BOOKING_DAYS_AHEAD) a las 23:59:59.999 (hora del negocio). Si falta solo uno, se completa:
 * from = hoy 00:00; to = from + 31 días (menos 1 ms).
 */
const resolveWindow = (query: ListAppointmentsQuery): { from: Date; to: Date } => {
    const from = query.from ?? getBusinessDayStart(0);
    const to =
        query.to ??
        (query.from
            ? new Date(from.getTime() + DEFAULT_WINDOW_DAYS * MS_PER_DAY - 1)
            : new Date(getBusinessDayStart(DEFAULT_WINDOW_DAYS).getTime() - 1));

    if (to < from) {
        throw new ApiError(ApiErrorCode.BAD_REQUEST, 'to must not be before from');
    }
    if (to.getTime() - from.getTime() > MAX_WINDOW_DAYS * MS_PER_DAY) {
        throw new ApiError(ApiErrorCode.BAD_REQUEST, `Date range must not exceed ${MAX_WINDOW_DAYS} days`);
    }

    return { from, to };
};

/**
 * Consulta una cita por id, sin importar su fecha ni su estado. Mismo alcance por rol que editarla:
 * client: las propias; receptionist: las de su sucursal; manager: las de las sucursales que administra.
 */
export const getAppointment = async (
    appointmentId: string,
    token: string
): Promise<AppointmentResponse | ClientAppointmentResponse> => {
    const performer = await isUserSessionValid(token);

    const appointment = await getAppointmentById(appointmentId);
    if (!appointment) {
        throw new ApiError(ApiErrorCode.NOT_FOUND, 'Appointment not found');
    }

    const shop = await getShopById(appointment.shop_id);
    if (!shop) {
        throw new ApiError(ApiErrorCode.NOT_FOUND, 'Shop not found');
    }

    const receptionistShopId =
        performer.role === 'receptionist' ? ((await getReceptionistByUserId(performer.id))?.shop_id ?? null) : null;

    if (
        !canViewAppointment(
            performer,
            { clientId: appointment.client_id, shopId: appointment.shop_id, shopManagerId: shop.manager_id },
            receptionistShopId
        )
    ) {
        throw new ApiError(ApiErrorCode.FORBIDDEN, 'Not authorized to view this appointment');
    }

    const services = await getServicesByAppointmentIds([appointment.id]);

    const responseBarber = await getResponseBarber(appointment.barber_id);

    if (performer.role === 'client') {
        return toClientAppointmentResponse(appointment, services, responseBarber);
    }

    const [client] = await getAppointmentClientsById(appointment.client_id !== null ? [appointment.client_id] : []);
    return toAppointmentResponse(appointment, services, responseBarber, client ?? null);
};

/**
 * Lista citas según el rol:
 * - client: solo las propias; los filtros exclusivos del personal se ignoran.
 * - receptionist: las de su sucursal.
 * - manager: las de las sucursales que administra.
 * El alcance se resuelve aquí y se aplica en SQL; shopId fuera de alcance responde 403.
 */
export const listAppointments = async (
    query: ListAppointmentsQuery,
    token: string
): Promise<AppointmentResponse[] | ClientAppointmentResponse[]> => {
    const performer = await isUserSessionValid(token);
    const { from, to } = resolveWindow(query);

    const filters: AppointmentListFilters = { from, to, statuses: query.status };

    if (performer.role === 'client') {
        filters.clientId = performer.id;
    } else {
        let accessibleShopIds: string[];
        if (performer.role === 'receptionist') {
            const receptionist = await getReceptionistByUserId(performer.id);
            if (!receptionist) {
                throw new ApiError(ApiErrorCode.FORBIDDEN, 'Receptionist is not assigned to a shop');
            }
            accessibleShopIds = [receptionist.shop_id];
        } else {
            accessibleShopIds = await getShopIdsByManagerId(performer.id);
        }

        if (query.shopId !== undefined) {
            if (!canViewShopAppointments(query.shopId, accessibleShopIds)) {
                throw new ApiError(ApiErrorCode.FORBIDDEN, 'Not authorized to view appointments of this shop');
            }
            accessibleShopIds = [query.shopId];
        }

        filters.shopIds = accessibleShopIds;
        filters.clientId = query.clientId;
        filters.barberId = query.barberId;
        if (query.clientType !== undefined) {
            filters.isRegisteredClient = query.clientType === 'registered';
        }
        if (query.isWalkIn !== undefined) {
            filters.isWalkIn = query.isWalkIn;
        }
    }

    const appointments = await getAppointments(filters);
    const services = await getServicesByAppointmentIds(appointments.map((a) => a.id));

    const servicesByAppointment = new Map<string, AppointmentService[]>();
    for (const service of services) {
        const list = servicesByAppointment.get(service.appointment_id) ?? [];
        list.push(service);
        servicesByAppointment.set(service.appointment_id, list);
    }

    const barbers = await getAppointmentBarbersById([...new Set(appointments.map((a) => a.barber_id))]);
    const barbersById = new Map(barbers.map((b) => [b.id, b]));

    if (performer.role === 'client') {
        return appointments.map((a) =>
            toClientAppointmentResponse(a, servicesByAppointment.get(a.id) ?? [], barbersById.get(a.barber_id) ?? null)
        );
    }

    const clientIds = [...new Set(appointments.flatMap((a) => (a.client_id !== null ? [a.client_id] : [])))];
    const clients = await getAppointmentClientsById(clientIds);
    const clientsById = new Map(clients.map((c) => [c.id, c]));

    return appointments.map((a) =>
        toAppointmentResponse(
            a,
            servicesByAppointment.get(a.id) ?? [],
            barbersById.get(a.barber_id) ?? null,
            a.client_id !== null ? (clientsById.get(a.client_id) ?? null) : null
        )
    );
};


/* No hay errores en la api aquí */
export const autoCheckInWalkIns = (now: Date): Promise<number> =>
    autoCheckInWalkInAppointments(now);

/* No hay errores en la api aquí */
export const markNoShow = (now: Date): Promise<number> =>
    markAppointmentAsNoShow(now, NO_SHOW_GRACE_MINUTES);

export const completeFinishedAppointments = (now: Date): Promise<number> =>
    completeCheckedInAppointments(now);
    
/* Esto es para hacerlo manual */
export const markAppointmentNoShow = async (appointmentId: string, token: string): Promise<AppointmentResponse> => {
    const performer = await isUserSessionValid(token);
    const appointment = await getAppointmentById(appointmentId);
    if (!appointment) {
        throw new ApiError(ApiErrorCode.NOT_FOUND, 'Appointment not found');
    }

    const shop = await getShopById(appointment.shop_id);
    if (!shop) {
        throw new ApiError(ApiErrorCode.NOT_FOUND, 'Shop not found');
    }

    const receptionistShopId =
        performer.role === 'receptionist' ? ((await getReceptionistByUserId(performer.id))?.shop_id ?? null) : null;

    if (!canMarkAppointmentNoShow(performer, { shopId: appointment.shop_id }, receptionistShopId)) {
        throw new ApiError(ApiErrorCode.FORBIDDEN, 'Not authorized to mark this appointment as no-show');
    }

    if (appointment.is_walk_in) {
        throw new ApiError(ApiErrorCode.CONFLICT, 'Walk-in appointments cannot be marked as no-show');
    }
    if (appointment.status !== 'scheduled' && appointment.status !== 'rescheduled') {
        throw new ApiError(ApiErrorCode.CONFLICT, 'Only scheduled or rescheduled appointments can be marked as no-show');
    }

    const now = new Date();
    const graceMinutes = 0;
    const noShowAt = appointment.scheduled_start.getTime();
    if (now.getTime() < noShowAt) {
        throw new ApiError(ApiErrorCode.CONFLICT, 'Appointment cannot be marked as no-show before its scheduled start');
    }

    const marked = await markAppointmentAsNoShowById(appointment.id, now, graceMinutes);
    if (!marked) {
        throw new ApiError(ApiErrorCode.CONFLICT, 'Appointment can no longer be marked as no-show');
    }

    const services = await getServicesByAppointmentIds([marked.id]);
    const [client] = await getAppointmentClientsById(marked.client_id !== null ? [marked.client_id] : []);
    return toAppointmentResponse(marked, services, await getResponseBarber(marked.barber_id), client ?? null);
};

/**
 * Marca manualmente como completada una cita en curso (`checked_in`); `completed_at` toma la hora actual.
 * Solo la recepción de la sucursal de la cita. Sin esta acción, el job la completa al llegar `scheduled_end`.
 */
export const completeAppointment = async (appointmentId: string, token: string): Promise<AppointmentResponse> => {
    const performer = await isUserSessionValid(token);
    const appointment = await getAppointmentById(appointmentId);
    if (!appointment) {
        throw new ApiError(ApiErrorCode.NOT_FOUND, 'Appointment not found');
    }

    const receptionistShopId =
        performer.role === 'receptionist' ? ((await getReceptionistByUserId(performer.id))?.shop_id ?? null) : null;

    if (!canCompleteAppointment(performer, { shopId: appointment.shop_id }, receptionistShopId)) {
        throw new ApiError(ApiErrorCode.FORBIDDEN, 'Not authorized to complete this appointment');
    }

    if (appointment.status !== 'checked_in') {
        throw new ApiError(ApiErrorCode.CONFLICT, 'Only checked-in appointments can be completed');
    }

    // La transición se condiciona otra vez al estado en el UPDATE: si el job u otra petición la completó antes, 409.
    const completed = await completeAppointmentById(appointment.id);
    if (!completed) {
        throw new ApiError(ApiErrorCode.CONFLICT, 'Appointment can no longer be completed');
    }

    const services = await getServicesByAppointmentIds([completed.id]);
    const [client] = await getAppointmentClientsById(completed.client_id !== null ? [completed.client_id] : []);
    return toAppointmentResponse(completed, services, await getResponseBarber(completed.barber_id), client ?? null);
};