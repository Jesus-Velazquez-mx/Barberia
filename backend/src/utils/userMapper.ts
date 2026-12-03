import type { User } from '../types/entities/user.interface.js';
import type { Manager } from '../types/entities/manager.interface.js';
import type { Receptionist } from '../types/entities/receptionist.interface.js';
import type { Client } from '../types/entities/client.interface.js';
import type { UserResponse } from '../types/dto/userResponse.interface.js';
import type { ManagerResponse } from '../types/dto/managerResponse.interface.js';
import type { ReceptionistResponse } from '../types/dto/receptionistResponse.interface.js';
import type {
    ClientResponse,
    ClientDetailResponse,
    ClientUpdateResponse,
} from '../types/dto/clientResponse.interface.js';
import type { ClientWithUser } from '../repositories/clientRepository.js';

/**
 * Elimina el hash de la contraseña y traduce los campos snake_case de la base de
 * datos a camelCase antes de exponer el usuario en una respuesta.
 */
export const toUserResponse = (user: User): UserResponse => ({
    id: user.id,
    role: user.role,
    email: user.email,
    phone: user.phone,
    firstName: user.first_name,
    lastName: user.last_name,
    birthDate: user.birth_date,
    gender: user.gender,
    createdAt: user.created_at,
    updatedAt: user.updated_at,
});

export const toManagerResponse = (manager: Manager): ManagerResponse => ({
    userId: manager.user_id,
    title: manager.title,
});

export const toReceptionistResponse = (receptionist: Receptionist): ReceptionistResponse => ({
    userId: receptionist.user_id,
    shopId: receptionist.shop_id,
    shiftId: receptionist.shift_id,
});

export const toClientResponse = (client: Client): ClientResponse => ({
    userId: client.user_id,
    facialStructureType: client.facial_structure_type,
    completedServicesCount: client.completed_services_count,
});

export const toClientDetailResponse = (client: ClientWithUser): ClientDetailResponse => ({
    id: client.id,
    role: client.role,
    email: client.email,
    phone: client.phone,
    firstName: client.first_name,
    lastName: client.last_name,
    birthDate: client.birth_date,
    gender: client.gender,
    facialStructureType: client.facial_structure_type,
    completedServicesCount: client.completed_services_count,
    createdAt: client.created_at,
    updatedAt: client.updated_at,
    clientTelegramId: client.client_telegram_id,
});

export const toClientUpdateResponse = (client: ClientWithUser): ClientUpdateResponse => ({
    ...toClientDetailResponse(client),
    profile: {
        facialStructureType: client.facial_structure_type,
        completedServicesCount: client.completed_services_count,
    },
});

// The *Profile mappers below are used to nest role data inside `user` in
// AuthResponse, where userId is redundant with the already-present user.id.
// There is no toBarberProfile: barbers never authenticate, so they never appear here.

export const toManagerProfile = (manager: Manager): Omit<ManagerResponse, 'userId'> => ({
    title: manager.title,
});

export const toReceptionistProfile = (receptionist: Receptionist): Omit<ReceptionistResponse, 'userId'> => ({
    shopId: receptionist.shop_id,
    shiftId: receptionist.shift_id,
});

export const toClientProfile = (client: Client): Omit<ClientResponse, 'userId'> => ({
    facialStructureType: client.facial_structure_type,
    completedServicesCount: client.completed_services_count,
});
