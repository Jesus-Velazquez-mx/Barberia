import type { ClientPayload, ClientRecord } from '../types/clientType';
import type { EditUserFormValues, User } from '../types/auth';
import { apiClient } from './apiClient';

interface ClientApi {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string | null;
    birthDate: string;
    gender: string;
    completedServicesCount: number;
    clientTelegramId: string | null;
}

type FacialStructureType = 'oval' | 'triangle' | 'heart' | 'round' | 'diamond' | 'square' | 'rectangle';

interface ClientDetailApi extends ClientApi {
    role: 'client';
    facialStructureType: FacialStructureType | null;
    createdAt: string;
    updatedAt: string;
}

/* Respuesta de PUT /clients/:id: los campos del detalle más `profile`, igual que user.profile del login. */
interface ClientUpdateApi extends ClientDetailApi {
    profile: {
        facialStructureType: FacialStructureType | null;
        completedServicesCount: number;
    };
}

/* Campos que el cliente puede cambiar de su propio perfil; phone en null lo borra. */
export type UpdateOwnProfileValues = Omit<Partial<EditUserFormValues>, 'phone'> & {
    phone?: string | null;
};

const authHeaders = (token: string): RequestInit => ({ headers: { Authorization: `Bearer ${token}` } });

const toClientRecord = (client: ClientApi): ClientRecord => ({
    id: client.id,
    firstName: client.firstName,
    lastName: client.lastName,
    email: client.email,
    phone: client.phone,
    birthDate: client.birthDate ? client.birthDate.slice(0, 10) : '',
    gender: client.gender,
    completedServicesCount: client.completedServicesCount,
    clientTelegramId: client.clientTelegramId
});

/* Obtiene todos los clientes registrados (solo manager o receptionist). */
export const getClients = async (token: string): Promise<ClientRecord[]> => {
    const { data } = await apiClient.get<ClientApi[]>('/clients', authHeaders(token));
    return data.map(toClientRecord);
};

/* Solo personal (manager o receptionist). Coincidencia parcial en nombre, apellido o correo; el backend devuelve máx. 20. */
export const searchClients = async (term: string, token: string): Promise<ClientRecord[]> => {
    const params = new URLSearchParams({ q: term });
    const { data } = await apiClient.get<ClientApi[]>(`/clients?${params}`, authHeaders(token));
    return data.map(toClientRecord);
};

/* Registra un nuevo cliente desde el panel del manager o recepcionista. */
export const createClient = async (payload: ClientPayload, token: string): Promise<ClientRecord> => {
    const { data } = await apiClient.post<ClientApi>(
        '/clients',
        {
            firstName: payload.firstName,
            lastName: payload.lastName,
            email: payload.email,
            phone: payload.phone,
            birthDate: payload.birthDate,
            gender: payload.gender,
            password: payload.password
        },
        authHeaders(token)
    );
    return toClientRecord(data);
};

/* Actualiza los datos personales de un cliente existente. */
export const updateClient = async (id: string, payload: ClientPayload, token: string): Promise<ClientRecord> => {
    const { data } = await apiClient.put<ClientApi>(
        `/clients/${id}`,
        {
            firstName: payload.firstName,
            lastName: payload.lastName,
            email: payload.email,
            phone: payload.phone,
            birthDate: payload.birthDate,
            gender: payload.gender
        },
        authHeaders(token)
    );
    return toClientRecord(data);
};

/* Elimina físicamente la cuenta de un cliente. */
export const deleteClient = async (id: string, token: string): Promise<void> => {
    await apiClient.delete(`/clients/${id}`, authHeaders(token));
};

/* Datos de un solo cliente como ClientRecord (incluye clientTelegramId; lo usa el QR de recordatorios). */
export const getClientById = async (id: string, token: string): Promise<ClientRecord> => {
    const { data } = await apiClient.get<ClientApi>(`/clients/${id}`, authHeaders(token));
    return toClientRecord(data);
};

/* Convierte el detalle de un cliente al User que se guarda en la sesión (requiere `profile`). */
const toUser = (data: ClientDetailApi): User => ({
    id: data.id,
    role: data.role,
    email: data.email,
    phone: data.phone,
    firstName: data.firstName,
    lastName: data.lastName,
    birthDate: data.birthDate ? data.birthDate.slice(0, 10) : '',
    gender: data.gender,
    createdAt: data.createdAt,
    updatedAt: data.updatedAt,
    profile: {
        facialStructureType: data.facialStructureType,
        completedServicesCount: data.completedServicesCount
    }
});

/* Perfil completo de un cliente. Un cliente solo puede consultar el suyo. */
export const getClientProfile = async (id: string, token: string): Promise<User> => {
    const { data } = await apiClient.get<ClientDetailApi>(`/clients/${id}`, authHeaders(token));
    return toUser(data);
};

/* El cliente actualiza sus propios datos. Devuelve el User listo para reemplazar el de la sesión. */
export const updateOwnProfile = async (id: string, values: UpdateOwnProfileValues, token: string): Promise<User> => {
    const { data } = await apiClient.put<ClientUpdateApi>(`/clients/${id}`, values, authHeaders(token));
    return { ...toUser(data), profile: data.profile };
};

/* El cliente cambia su propia contraseña. */
export const changeOwnPassword = async (id: string, newPassword: string, token: string): Promise<void> => {
    await apiClient.put<ClientUpdateApi>(`/clients/${id}`, { password: newPassword }, authHeaders(token));
};
