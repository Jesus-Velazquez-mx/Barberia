/* Clientes registrados, tal como los administra el manager. */
export interface ClientRecord {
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

/* Valores del formulario de alta/edición de clientes. */
export interface ClientFormValues {
    firstName: string;
    lastName: string;
    phone: string;
    email: string;
    birthDate: string;
    gender: string;
    password: string;
    confirmPassword: string;
}

/* Lo que se envía al servicio. */
export interface ClientPayload {
    firstName: string;
    lastName: string;
    email: string;
    phone: string | null;
    birthDate: string;
    gender: string;
    password?: string;
}
