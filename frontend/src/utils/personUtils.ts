export interface NameParts {
    firstName: string;
    lastName: string;
}

export const joinFullName = ({ firstName, lastName }: NameParts): string => `${firstName} ${lastName}`.trim();

/* Quita espacios sobrantes: "  Juan   Carlos " => "Juan Carlos". */
export const normalizeName = (value: string): string => value.trim().replace(/\s+/g, ' ');

/* Deja solo los dígitos: "667 123-4567" => "6671234567". */
export const normalizePhone = (value: string): string => value.replace(/\D/g, '');

/* "6671234567" => "667 123 4567". Si no tiene 10 dígitos se muestra tal cual. */
export function formatPhone(phone: string | null): string {
    if (!phone) return '—';

    const digits = normalizePhone(phone);
    if (digits.length !== 10) return phone;

    return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`;
}
