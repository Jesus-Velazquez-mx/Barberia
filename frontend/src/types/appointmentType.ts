/* Estados que muestra la vista de citas del personal. */
export type AppointmentStatus = 'scheduled' | 'rescheduled' | 'checkedIn' | 'completed' | 'cancelled' | 'noShow';

export interface AppointmentServiceItem {
    serviceId: string;
    name: string;
    priceAtBooking: number;
    durationMinutesAtBooking: number;
}

/* Servicio gratis de una cita de recompensa. */
export interface RewardDiscount {
    serviceId: string;
    amount: number;
}

/* Cita lista para mostrarse: ya trae los nombres (cliente, barbero, sucursal, servicios).
   El GET /appointments del backend solo devuelve ids; el servicio se encarga de completarlos
   (ver services/appointmentService.ts). */
export interface AppointmentRecord {
    id: string;
    shopId: string;
    shopName: string;
    barberId: string;
    barberName: string;
    /* true para citas sin reserva previa (walk-in); pasan automáticamente a checked_in al llegar su hora. */
    isWalkIn: boolean;
    /* null para invitados o para clientes cuya cuenta fue eliminada. */
    clientId: string | null;
    isRegisteredClient: boolean;
    clientName: string;
    /* null para invitados. */
    clientEmail: string | null;
    status: AppointmentStatus;
    /* ISO 8601 (UTC). */
    scheduledStart: string;
    scheduledEnd: string;
    checkedInAt: string | null;
    completedAt: string | null;
    /* Fecha y hora en que estaba agendada originalmente. */
    originalScheduledStart: string | null;
    /* Último cambio de fecha, hora o barbero; null si nunca se reagendó. Se conserva en cualquier estado. */
    rescheduledAt: string | null;
    /* Solo en citas canceladas. */
    cancelledAt: string | null;
    cancellationReason: string | null;
    notes: string | null;
    /* true cuando la cita se canjeó con la recompensa de lealtad (is_reward_redemption). */
    isRewardRedemption?: boolean;
    /* null cuando la cita no canjea recompensa. */
    rewardDiscount: RewardDiscount | null;
    /* Suma de los servicios menos el descuento. */
    amountDue: number;
    services: AppointmentServiceItem[];
    createdAt: string;
    updatedAt: string;
}

/* Valores de los filtros (formulario). Las fechas son texto dd/mm/aaaa, como en DateField;
   '' significa "sin límite". */
export interface AppointmentFilterValues {
    serviceFrom: string;
    serviceTo: string;
    createdFrom: string;
    createdTo: string;
    /* 'all' = todas las sucursales. */
    shopId: string;
    /* 'all' = todos los servicios. */
    serviceId: string;
    /* 'all' = todos los estados. */
    status: string;
}

export type SortDirection = 'asc' | 'desc';

/** Carga útil para editar una cita existente (PUT /api/appointments/:id). */
export interface UpdateAppointmentPayload {
    barberId?: string;
    serviceIds?: string[];
    scheduledStart?: string;
    notes?: string | null;
}

/** Carga útil para cancelar una cita existente (PUT /api/appointments/:id/cancel). */
export interface CancelAppointmentPayload {
    reason?: string | null;
}
