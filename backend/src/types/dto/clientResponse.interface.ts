import type { FacialStructureType } from '../entities/client.interface.js';
import type { UserRole } from '../entities/user.interface.js';

export interface ClientResponse {
    userId: string;
    facialStructureType: FacialStructureType | null;
    completedServicesCount: number;
}

export interface ClientDetailResponse {
    id: string;
    role: UserRole;
    email: string;
    phone: string | null;
    firstName: string;
    lastName: string;
    birthDate: string;
    gender: string;
    facialStructureType: FacialStructureType | null;
    completedServicesCount: number;
    createdAt: Date;
    updatedAt: Date;
    clientTelegramId: string | null;
}

// Respuesta de PUT /api/clients/:id. Además de los campos planos incluye `profile` con la
// misma forma que AuthResponse.user.profile, para que el cliente pueda reemplazar su sesión guardada.
export type ClientUpdateResponse = ClientDetailResponse & { profile: Omit<ClientResponse, 'userId'> };

export interface LoyaltyStatusResponse {
    completedServicesCount: number;
    threshold: number;
    appointmentsUntilReward: number;
    rewardAvailable: boolean;
    hasOpenRewardAppointment: boolean;
    rewardAppliesOnNextBooking: boolean;
}
