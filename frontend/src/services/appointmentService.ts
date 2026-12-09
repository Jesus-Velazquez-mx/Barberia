import { apiClient } from './apiClient';
import { ApiError } from '../types/api';
import type {
    AppointmentRecord,
    AppointmentStatus,
    CancelAppointmentPayload,
    RewardDiscount,
    UpdateAppointmentPayload
} from '../types/appointmentType';
import { getShops, getOfferedServices } from './shopService';

export type { CancelAppointmentPayload, UpdateAppointmentPayload };

/* ---------- Tipos de la API ---------- */

interface AppointmentClientApi {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string | null;
    completedServicesCount: number;
}

interface AppointmentBarberApi {
    id: string;
    firstName: string;
    lastName: string;
}

/* Coincide con ClientAppointmentResponse / AppointmentResponse del backend (types/dto/appointmentResponse.interface.ts).
   Los campos de cliente solo los recibe el personal; el cliente recibe únicamente sus propias citas, sin ellos. */
interface AppointmentApi {
    id: string;
    shopId: string;
    barberId: string;
    /* Viene aunque el barbero ya no acepte reservas o esté dado de baja. */
    barber?: AppointmentBarberApi | null;
    isWalkIn: boolean;
    status: string;
    client?: AppointmentClientApi | null;
    clientName?: string | null;
    clientEmail?: string | null;
    guestClientName?: string | null;
    isRegisteredClient?: boolean;
    originalScheduledStart: string;
    /* null si la cita nunca cambió de fecha, hora o barbero. */
    rescheduledAt?: string | null;
    scheduledStart: string;
    scheduledEnd: string;
    checkedInAt: string | null;
    completedAt: string | null;
    cancelledAt: string | null;
    cancellationReason: string | null;
    notes: string | null;
    isRewardRedemption: boolean;
    rewardDiscount: RewardDiscount | null;
    amountDue: number;
    services: { serviceId: string; priceAtBooking: number; durationMinutesAtBooking: number }[];
    createdAt: string;
    updatedAt: string;
}

/*
   El cliente omite clientId y guestClientName: el backend usa el usuario del token.
*/
export interface CreateAppointmentPayload {
    barberId: string;
    serviceIds: string[];
    /* Uno de los startTimes de GET /shops/:id/availability para ese barbero y esos servicios. */
    scheduledStart: string;
    clientId?: string;
    guestClientName?: string;
    notes?: string;
    /* Servicio sin cita (solo personal): el horario debe ser de hoy; pasa sola a checked_in al llegar su hora. */
    isWalkIn?: boolean;
}

/* Respuesta normalizada de POST /appointments para mostrar la confirmación con la decisión del servidor. */
export interface CreatedAppointment {
    id: string;
    shopId: string;
    barberId: string;
    isWalkIn: boolean;
    scheduledStart: string;
    scheduledEnd: string;
    isRewardRedemption: boolean;
    rewardDiscount: RewardDiscount | null;
    amountDue: number;
    services: {
        serviceId: string;
        priceAtBooking: number;
        durationMinutesAtBooking: number;
    }[];
}

export interface AppointmentClientInfo {
    id: string;
    name: string;
    email: string | null;
}

export interface DateRange {
    from: Date;
    to: Date;
}

/* Filtros que el backend aplica en GET /appointments (el personal los usa todos; el cliente solo el rango).
   `status` usa los estados de la app (checkedIn, noShow...); se convierten a los del backend al consultar. */
export interface AppointmentQuery {
    range?: DateRange;
    shopId?: string;
    status?: AppointmentStatus;
}

/* ---------- Utilidades ---------- */

const STATUS_MAP: Record<string, AppointmentStatus> = {
    scheduled: 'scheduled',
    rescheduled: 'rescheduled',
    checked_in: 'checkedIn',
    completed: 'completed',
    cancelled: 'cancelled',
    no_show: 'noShow'
};

const API_STATUS: Record<AppointmentStatus, string> = {
    scheduled: 'scheduled',
    rescheduled: 'rescheduled',
    checkedIn: 'checked_in',
    completed: 'completed',
    cancelled: 'cancelled',
    noShow: 'no_show'
};

const authHeaders = (token: string): RequestInit => ({ headers: { Authorization: `Bearer ${token}` } });

/* ---------- Catálogos (nombres) ---------- */

interface Catalogs {
    shops: Map<string, string>;
    services: Map<string, string>;
}

/* Si un catálogo falla (o la entidad ya no está activa), la cita se muestra igual con un nombre genérico. */
async function loadCatalogs(token: string): Promise<Catalogs> {
    const [shopsResult, servicesResult] = await Promise.allSettled([getShops(), getOfferedServices(token, true)]);

    const shops = new Map<string, string>();
    if (shopsResult.status === 'fulfilled') {
        (shopsResult.value as { id: string; name: string }[]).forEach((s) => shops.set(s.id, s.name));
    }

    const services = new Map<string, string>();
    if (servicesResult.status === 'fulfilled') {
        (servicesResult.value as { id: string; name: string }[]).forEach((s) => services.set(s.id, s.name));
    }

    return { shops, services };
}

/* ---------- Mapper ---------- */

/* Quién es el cliente de la cita: el personal lo recibe del backend; en la vista del cliente es el usuario en sesión. */
function resolveClient(
    a: AppointmentApi,
    own?: AppointmentClientInfo
): Pick<AppointmentRecord, 'clientId' | 'isRegisteredClient' | 'clientName' | 'clientEmail'> {
    if (own) {
        return { clientId: own.id, isRegisteredClient: true, clientName: own.name, clientEmail: own.email };
    }
    if (a.client) {
        return {
            clientId: a.client.id,
            isRegisteredClient: true,
            clientName: `${a.client.firstName} ${a.client.lastName}`.trim(),
            clientEmail: a.client.email
        };
    }
    return {
        clientId: null,
        isRegisteredClient: a.isRegisteredClient ?? false,
        clientName: a.guestClientName ?? a.clientName ?? 'Cliente',
        clientEmail: a.clientEmail ?? null
    };
}

function toRecord(a: AppointmentApi, catalogs: Catalogs, client?: AppointmentClientInfo): AppointmentRecord {
    return {
        id: a.id,
        shopId: a.shopId,
        shopName: catalogs.shops.get(a.shopId) ?? 'Sucursal',
        barberId: a.barberId,
        barberName: a.barber ? `${a.barber.firstName} ${a.barber.lastName}`.trim() : 'Barbero',
        isWalkIn: Boolean(a.isWalkIn),
        ...resolveClient(a, client),
        status: STATUS_MAP[a.status] ?? 'scheduled',
        scheduledStart: a.scheduledStart,
        scheduledEnd: a.scheduledEnd,
        checkedInAt: a.checkedInAt,
        completedAt: a.completedAt,
        originalScheduledStart: a.originalScheduledStart,
        rescheduledAt: a.rescheduledAt ?? null,
        cancelledAt: a.cancelledAt,
        cancellationReason: a.cancellationReason,
        notes: a.notes,
        isRewardRedemption: a.isRewardRedemption,
        rewardDiscount: a.rewardDiscount
            ? { serviceId: a.rewardDiscount.serviceId, amount: Number(a.rewardDiscount.amount) }
            : null,
        amountDue: Number(a.amountDue),
        services: a.services.map((s) => ({
            serviceId: s.serviceId,
            name: catalogs.services.get(s.serviceId) ?? 'Servicio',
            // Postgres puede entregar NUMERIC como texto.
            priceAtBooking: Number(s.priceAtBooking),
            durationMinutesAtBooking: Number(s.durationMinutesAtBooking)
        })),
        createdAt: a.createdAt,
        updatedAt: a.updatedAt
    };
}

/* Sin rango, el backend aplica su ventana por defecto (resolveWindow). */
async function fetchRecords(
    token: string,
    query: AppointmentQuery = {},
    client?: AppointmentClientInfo
): Promise<AppointmentRecord[]> {
    const params = new URLSearchParams();
    if (query.range) {
        params.set('from', query.range.from.toISOString());
        params.set('to', query.range.to.toISOString());
    }
    if (query.shopId) params.set('shopId', query.shopId);
    if (query.status) params.set('status', API_STATUS[query.status]);

    const queryString = params.toString() ? `?${params}` : '';
    const { data } = await apiClient.get<AppointmentApi[]>(`/appointments${queryString}`, authHeaders(token));

    const catalogs = await loadCatalogs(token);
    return data.map((a) => toRecord(a, catalogs, client));
}

/* ---------- Consultas (solo lectura) ---------- */

/* Vista del personal. El alcance (recepción: su sucursal; manager: sus sucursales) lo resuelve el backend con el token.
   `_role` se conserva solo para no romper las llamadas actuales; ya no se usa. */
export const getAppointments = async (
    token: string,
    _role?: string,
    query?: AppointmentQuery
): Promise<AppointmentRecord[]> => fetchRecords(token, query);

/* Vista del cliente: el backend devuelve solo sus citas. */
export const getMyAppointments = async (
    token: string,
    client: AppointmentClientInfo,
    range?: DateRange
): Promise<AppointmentRecord[]> => fetchRecords(token, { range }, client);

/* GET /appointments/:id: sin importar fecha ni estado. Devuelve null si la cita no existe (404). */
export const getAppointmentById = async (
    token: string,
    appointmentId: string,
    client?: AppointmentClientInfo
): Promise<AppointmentRecord | null> => {
    try {
        const { data } = await apiClient.get<AppointmentApi>(`/appointments/${appointmentId}`, authHeaders(token));
        const catalogs = await loadCatalogs(token);
        return toRecord(data, catalogs, client);
    } catch (error) {
        if (error instanceof ApiError && error.status === 404) return null;
        throw error;
    }
};

/* ---------- Escritura ---------- */

/* Si otra persona tomó el horario primero, el backend responde 409. */
export const createAppointment = async (
    token: string,
    payload: CreateAppointmentPayload
): Promise<CreatedAppointment> => {
    const { data } = await apiClient.post<AppointmentApi>('/appointments', payload, authHeaders(token));
    return {
        id: data.id,
        shopId: data.shopId,
        barberId: data.barberId,
        isWalkIn: Boolean(data.isWalkIn),
        scheduledStart: data.scheduledStart,
        scheduledEnd: data.scheduledEnd,
        isRewardRedemption: Boolean(data.isRewardRedemption),
        rewardDiscount: data.rewardDiscount
            ? { serviceId: data.rewardDiscount.serviceId, amount: Number(data.rewardDiscount.amount) }
            : null,
        amountDue: Number(data.amountDue),
        services: data.services.map((s) => ({
            serviceId: s.serviceId,
            priceAtBooking: Number(s.priceAtBooking),
            durationMinutesAtBooking: Number(s.durationMinutesAtBooking)
        }))
    };
};

/**
 * Edita una cita existente (horario, barbero, servicios y/o notas).
 * Requiere token JWT. Retorna el AppointmentRecord actualizado con catálogos resueltos.
 * - Cliente: solo sus propias citas con al menos 8 horas de anticipación.
 * - Personal (recepcionista / manager): citas de su ámbito, sin límite de 8 horas.
 * - Si el nuevo horario choca o la cita ya no es editable, responde 409.
 */
export const updateAppointment = async (
    token: string,
    appointmentId: string,
    payload: UpdateAppointmentPayload,
    client?: AppointmentClientInfo
): Promise<AppointmentRecord> => {
    const { data } = await apiClient.put<AppointmentApi>(`/appointments/${appointmentId}`, payload, authHeaders(token));
    const catalogs = await loadCatalogs(token);
    return toRecord(data, catalogs, client);
};

/**
 * Cancela una cita (status 'cancelled').
 * Requiere token JWT. Opcionalmente recibe motivo de cancelación.
 * Retorna el AppointmentRecord cancelado con catálogos resueltos.
 * - Solo se pueden cancelar citas futuras con estado scheduled o rescheduled.
 * - Cliente: solo sus propias citas con al menos 8 horas de anticipación.
 * - Personal: citas de su ámbito, sin límite de 8 horas.
 */
export const cancelAppointment = async (
    token: string,
    appointmentId: string,
    payload?: CancelAppointmentPayload,
    client?: AppointmentClientInfo
): Promise<AppointmentRecord> => {
    const { data } = await apiClient.put<AppointmentApi>(
        `/appointments/${appointmentId}/cancel`,
        payload ?? {},
        authHeaders(token)
    );
    const catalogs = await loadCatalogs(token);
    return toRecord(data, catalogs, client);
};

export const markAppointmentNoShow = async (token: string, appointmentId: string): Promise<void> => {
    await apiClient.put<AppointmentApi>(`/appointments/${appointmentId}/no-show`, {}, authHeaders(token));
};
/**
 * Registra el check-in de una cita (status 'checked_in').
 * Requiere token JWT (solo receptionist de la sucursal o manager de la sucursal).
 * Retorna el AppointmentRecord actualizado con catálogos resueltos.
 */
export const checkInAppointment = async (token: string, appointmentId: string): Promise<AppointmentRecord> => {
    const { data } = await apiClient.put<AppointmentApi>(
        `/appointments/${appointmentId}/check-in`,
        {},
        authHeaders(token)
    );
    const catalogs = await loadCatalogs(token);
    return toRecord(data, catalogs);
};

/**
 * Marca como completada una cita en curso (status 'checked_in' → 'completed'; completedAt = hora actual).
 * Requiere token JWT (solo receptionist de la sucursal).
 */
export const completeAppointment = async (token: string, appointmentId: string): Promise<AppointmentRecord> => {
    const { data } = await apiClient.put<AppointmentApi>(
        `/appointments/${appointmentId}/complete`,
        {},
        authHeaders(token)
    );
    const catalogs = await loadCatalogs(token);
    return toRecord(data, catalogs);
};
