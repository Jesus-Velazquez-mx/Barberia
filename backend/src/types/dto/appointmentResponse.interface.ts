import type { AppointmentStatus } from '../entities/appointment.interface.js';

export interface AppointmentServiceResponse {
    serviceId: string;
    priceAtBooking: number;
    durationMinutesAtBooking: number;
}
export interface RewardDiscountResponse {
    serviceId: string;
    amount: number;
}

export interface AppointmentBarber {
    id: string;
    firstName: string;
    lastName: string;
}

export interface ClientAppointmentResponse {
    id: string;
    shopId: string;
    barberId: string;
    barber: AppointmentBarber | null;
    isWalkIn: boolean;
    status: AppointmentStatus;
    originalScheduledStart: Date;
    rescheduledAt: Date | null;
    scheduledStart: Date;
    scheduledEnd: Date;
    checkedInAt: Date | null;
    completedAt: Date | null;
    cancelledAt: Date | null;
    cancellationReason: string | null;
    notes: string | null;
    isRewardRedemption: boolean;
    rewardDiscount: RewardDiscountResponse | null;
    amountDue: number;
    services: AppointmentServiceResponse[];
    createdAt: Date;
    updatedAt: Date;
}

export interface AppointmentResponse extends ClientAppointmentResponse {
    client: AppointmentClient | null;
    clientName: string | null;
    clientEmail: string | null;
    guestClientName: string | null;
    isRegisteredClient: boolean;
}

export interface AppointmentClient {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string | null;
    completedServicesCount: number;
}
