export type AppointmentStatus = 'scheduled' | 'rescheduled' | 'checked_in' | 'completed' | 'cancelled' | 'no_show';

export interface Appointment {
    id: string;
    shop_id: string;
    client_id: string | null;
    is_registered_client: boolean;
    client_name: string | null;
    client_email: string | null;
    guest_client_name: string | null;
    barber_id: string;
    is_walk_in: boolean;
    status: AppointmentStatus;
    original_scheduled_start: Date;
    // Último cambio de fecha, hora o barbero; null si nunca se reagendó.
    rescheduled_at: Date | null;
    scheduled_start: Date;
    scheduled_end: Date;
    checked_in_at: Date | null;
    completed_at: Date | null;
    cancelled_at: Date | null;
    cancellation_reason: string | null;
    notes: string | null;
    is_reward_redemption: boolean;
    created_at: Date;
    updated_at: Date;
}
