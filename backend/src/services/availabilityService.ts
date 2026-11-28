import { ApiError, ApiErrorCode } from '../errors/ApiError.js';
import { getServicesByIds } from '../repositories/offeredServiceRepository.js';
import { getShopById } from '../repositories/shopRepository.js';
import { getActiveBarbersByShop, getBarberById } from '../repositories/barberRepository.js';
import {
    getAppointmentById,
    getBlockingAppointmentsByBarberIdsAndRange,
    getServicesByAppointmentIds,
} from '../repositories/appointmentRepository.js';
import { getAllShifts } from '../repositories/shiftRepository.js';
import type { OfferedService } from '../types/entities/offeredService.interface.js';
import { timeToMinutes, toBusinessWallClockMs, businessWallClockToUtcMs, getBusinessToday } from '../utils/businessTime.js';

/** Máximo de días de anticipación con los que se puede consultar/agendar. */
export const MAX_BOOKING_DAYS_AHEAD = 30;

/** Días de la semana en que las sucursales abren (0 = domingo, igual que en la BD). Todas cierran domingo. */
export const OPEN_DAYS_OF_WEEK = [1, 2, 3, 4, 5, 6];

/** Separación entre horarios de inicio candidatos dentro de cada hueco libre. */
export const SLOT_STEP_MINUTES = 15;

const MS_PER_MINUTE = 60_000;
const MS_PER_DAY = 24 * 60 * MS_PER_MINUTE;

export interface GetAvailableSlotsInput {
    shopId: string;
    /** Fecha en formato YYYY-MM-DD, interpretada en UTC. */
    date: string;
    /** Servicios de la cita; los horarios se calculan con la suma de sus duraciones. */
    serviceIds: string[];
    /** Cita que se está editando: no cuenta como ocupada, para que no choque consigo misma. */
    excludeAppointmentId?: string;
}

export interface AvailableSlotsByBarber {
    barberId: string;
    firstName: string;
    lastName: string;
    /** Horarios de inicio agendables en ISO 8601 UTC. */
    startTimes: string[];
}

/** Intervalo semiabierto [start, end) en minutos desde la medianoche UTC de la fecha. */
export type Interval = [number, number];

/**
 * Lógica pura: a cada ventana le resta los intervalos ocupados y divide cada hueco libre
 * desde su propio inicio en pasos de `step`, conservando los inicios cuyo
 * [start, start + duration) cabe en el hueco y no son anteriores a `notBefore`.
 * Después de una cita, los horarios arrancan justo donde ésta termina.
 */
export const computeStartMinutes = (
    windows: Interval[],
    busy: Interval[],
    duration: number,
    notBefore = -Infinity,
    step = SLOT_STEP_MINUTES
): number[] => {
    const sortedBusy = [...busy].sort((a, b) => a[0] - b[0]);
    const starts: number[] = [];
    for (const [winStart, winEnd] of windows) {
        let cursor = winStart;
        // El centinela [winEnd, winEnd] cierra el último hueco de la ventana.
        for (const [busyStart, busyEnd] of [...sortedBusy, [winEnd, winEnd]]) {
            const gapEnd = Math.min(busyStart, winEnd);
            for (let s = cursor; s + duration <= gapEnd; s += step) {
                if (s >= notBefore) starts.push(s);
            }
            cursor = Math.max(cursor, busyEnd);
            if (cursor >= winEnd) break;
        }
    }
    return [...new Set(starts)].sort((a, b) => a - b);
};

/** Valida 'YYYY-MM-DD' y devuelve la medianoche UTC de esa fecha en ms. */
const parseDate = (date: string): number => {
    const ms = /^\d{4}-\d{2}-\d{2}$/.test(date) ? Date.parse(`${date}T00:00:00Z`) : NaN;
    if (Number.isNaN(ms) || new Date(ms).toISOString().slice(0, 10) !== date) {
        throw new ApiError(ApiErrorCode.INVALID_INPUT, 'Invalid date, expected YYYY-MM-DD');
    }
    return ms;
};

/**
 * Devuelve los servicios pedidos, o lanza 404 si alguno no existe o está inactivo.
 */
export const getBookableServices = async (serviceIds: string[]): Promise<OfferedService[]> => {
    const services = await getServicesByIds(serviceIds);
    if (services.length !== new Set(serviceIds).size || services.some((s) => !s.is_active)) {
        throw new ApiError(ApiErrorCode.NOT_FOUND, 'Service not found or is inactive');
    }
    return services;
};

/**
 * Calcula, por barbero elegible de la sucursal, los horarios de inicio agendables para
 * los servicios en la fecha dada (duración = suma de sus duraciones): ventana del turno
 * del barbero (si la sucursal abre ese día), menos las citas scheduled / checked_in, con
 * cada hueco libre dividido en pasos de SLOT_STEP_MINUTES.
 * `date` es la fecha de calendario del negocio (zona BUSINESS_TIMEZONE). Internamente, turnos,
 * ventanas y huecos se calculan en hora de pared del negocio (mismo truco que toBusinessWallClockMs:
 * un ms "ficticio-UTC" que, leído con getters UTC, muestra esa hora de pared); los `startTimes` que
 * se devuelven son instantes UTC reales (convertidos con businessWallClockToUtcMs), igual que
 * `scheduled_start`/`scheduled_end` en la base de datos.
 */
export const getAvailableSlots = async ({
    shopId,
    date,
    serviceIds,
    excludeAppointmentId,
}: GetAvailableSlotsInput): Promise<AvailableSlotsByBarber[]> => {
    const dayStart = parseDate(date);
    // "Ahora" en hora de pared del negocio (BUSINESS_TIMEZONE), no del servidor.
    const now = toBusinessWallClockMs();
    const todayStart = now - (now % MS_PER_DAY);

    if (dayStart < todayStart) {
        throw new ApiError(ApiErrorCode.INVALID_INPUT, 'La fecha no puede estar en pasado');
    }
    if (dayStart > todayStart + MAX_BOOKING_DAYS_AHEAD * MS_PER_DAY) {
        throw new ApiError(ApiErrorCode.INVALID_INPUT, `Date cannot be more than ${MAX_BOOKING_DAYS_AHEAD} days ahead`);
    }

    const duration = await resolveServicesDurationMinutes(serviceIds, excludeAppointmentId);

    const shop = await getShopById(shopId);
    if (!shop || !shop.is_active) {
        throw new ApiError(ApiErrorCode.NOT_FOUND, 'Shop not found or is inactive');
    }

    const barbers = await getActiveBarbersByShop(shopId);

    // Al editar una cita, si el barbero asignado dejó de aceptar reservas pero sigue activo en la sucursal,
    // se incluye para que pueda conservarse (notas, servicios o reprogramación de su propio horario).
    if (excludeAppointmentId) {
        const excludedAppointment = await getAppointmentById(excludeAppointmentId);
        if (
            excludedAppointment &&
            excludedAppointment.shop_id === shopId &&
            !barbers.some((b) => b.id === excludedAppointment.barber_id)
        ) {
            const currentBarber = await getBarberById(excludedAppointment.barber_id);
            if (currentBarber && currentBarber.shop_id === shopId && currentBarber.deleted_at === null) {
                barbers.push(currentBarber);
            }
        }
    }

    if (barbers.length === 0) return [];

    const barberIds: string[] = barbers.map((b: { id: string }) => b.id);
    const dayOfWeek = new Date(dayStart).getUTCDay(); // 0 = domingo, igual que la BD

    // Ninguna sucursal abre en domingo: ningún barbero tiene horarios ese día.
    if (!OPEN_DAYS_OF_WEEK.includes(dayOfWeek)) {
        return barbers.map((barber: { id: string; first_name: string; last_name: string }) => ({ barberId: barber.id, firstName: barber.first_name, lastName: barber.last_name, startTimes: [] }));
    }

    // El día de negocio [dayStart, dayStart + 1 día) en hora de pared corresponde a este rango
    // real en UTC; las citas se buscan en ese rango, no en el literal [dayStart, dayStart + 1 día).
    const [appointments, shifts] = await Promise.all([
        getBlockingAppointmentsByBarberIdsAndRange(
            barberIds,
            new Date(businessWallClockToUtcMs(dayStart)),
            new Date(businessWallClockToUtcMs(dayStart + MS_PER_DAY)),
            excludeAppointmentId
        ),
        getAllShifts(),
    ]);

    // scheduled_start/scheduled_end son instantes UTC reales; se pasan a hora de pared del
    // negocio antes de compararlos con las ventanas (que ya están en esa misma convención).
    const toMinutes = (d: Date) => (toBusinessWallClockMs(new Date(d).getTime()) - dayStart) / MS_PER_MINUTE;
    // Hoy no se ofrecen inicios que ya pasaron.
    const notBefore = dayStart === todayStart ? (now - dayStart) / MS_PER_MINUTE : -Infinity;

    return barbers.map((barber: { id: string; first_name: string; last_name: string; shift_id: string }) => {
        const shift = shifts.find((s) => s.id === barber.shift_id);
        const windows: Interval[] = shift ? [[timeToMinutes(shift.start_time), timeToMinutes(shift.end_time)]] : [];

        const busy = appointments
            .filter((a) => a.barber_id === barber.id)
            .map((a): Interval => [toMinutes(a.scheduled_start), toMinutes(a.scheduled_end)]);

        return {
            barberId: barber.id,
            firstName: barber.first_name,
            lastName: barber.last_name,
            startTimes: computeStartMinutes(windows, busy, duration, notBefore).map((m) =>
                new Date(businessWallClockToUtcMs(dayStart + m * MS_PER_MINUTE)).toISOString()
            ),
        };
    });
};

export interface GetNextAvailableSlotsInput {
    shopId: string;
    /** Servicios de la cita; los horarios se calculan con la suma de sus duraciones. */
    serviceIds: string[];
}

export interface NextAvailableSlot {
    barberId: string;
    firstName: string;
    lastName: string;
    /** Próximo horario de inicio agendable hoy, en ISO 8601 UTC. */
    startTime: string;
}

/**
 * Próximo slot disponible de cada barbero de la sucursal para un walk-in: el primer `startTime` que
 * getAvailableSlots ofrece hoy (día de negocio en BUSINESS_TIMEZONE) a cada barbero, de modo que todo slot
 * devuelto es aceptado por POST /appointments con los mismos servicios. Hereda sus reglas: turnos,
 * is_accepting_bookings, días abiertos, citas que ocupan agenda y horas ya pasadas.
 * Los barberos sin slot restante hoy se omiten; si ninguno tiene, la lista es vacía (p. ej. domingo).
 * Ordenado por `startTime` ascendente; los empates se ordenan por nombre solo para que la respuesta sea estable.
 */
export const getNextAvailableSlots = async ({
    shopId,
    serviceIds,
}: GetNextAvailableSlotsInput): Promise<NextAvailableSlot[]> => {
    const availability = await getAvailableSlots({ shopId, date: getBusinessToday(), serviceIds });

    const withSlot = availability.filter((b) => b.startTimes.length > 0);
    if (withSlot.length === 0) return [];

    // getAvailableSlots solo expone ids; los nombres salen de los mismos barberos elegibles de la sucursal.
    // const barbers = await getActiveBarbersByShop(shopId);
    // const nameById = new Map(barbers.map((b) => [b.id, `${b.first_name} ${b.last_name}`]));

    return withSlot
        .map((b) => ({ barberId: b.barberId, firstName: b.firstName, lastName: b.lastName, startTime: b.startTimes[0] }))
        .sort((a, b) => a.startTime.localeCompare(b.startTime) || a.firstName.localeCompare(b.firstName));
};

/**
 * Calcula la duración total en minutos de los servicios solicitados.
 * Si se está editando una cita (`excludeAppointmentId`), los servicios que ya formaban parte
 * de ella conservan su `duration_minutes_at_booking` aunque hayan sido desactivados;
 * los servicios nuevos deben existir y estar activos en el catálogo.
 */
const resolveServicesDurationMinutes = async (serviceIds: string[], excludeAppointmentId?: string): Promise<number> => {
    if (!excludeAppointmentId) {
        const services = await getBookableServices(serviceIds);
        return services.reduce((sum, s) => sum + s.duration_minutes, 0);
    }

    const existingServices = await getServicesByAppointmentIds([excludeAppointmentId]);
    const existingDurationById = new Map(
        existingServices.map((s) => [s.service_id, s.duration_minutes_at_booking])
    );

    const newServiceIds = serviceIds.filter((id) => !existingDurationById.has(id));
    const newCatalogServices = newServiceIds.length > 0 ? await getBookableServices(newServiceIds) : [];
    const newDurationById = new Map(newCatalogServices.map((s) => [s.id, s.duration_minutes]));

    return serviceIds.reduce((sum, id) => {
        const duration = existingDurationById.get(id) ?? newDurationById.get(id) ?? 0;
        return sum + duration;
    }, 0);
};
