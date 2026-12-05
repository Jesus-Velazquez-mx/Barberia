/*
 * Reglas comunes para todo campo donde se define una contraseña (registro, altas, reactivación y cambio).
 * El inicio de sesión no las usa: debe aceptar contraseñas creadas antes de esta política.
 * Las funciones devuelven `true` o el mensaje de error, el formato que espera `validate` de react-hook-form.
 */

/* RN-03: mínimo 8 caracteres, al menos una mayúscula y un número */
const PASSWORD_POLICY_REGEX = /^(?=.*[A-Z])(?=.*\d).{8,}$/;

export const PASSWORD_POLICY_MESSAGE = 'La contraseña debe tener al menos 8 caracteres, una mayúscula y un número.';
export const PASSWORD_PLACEHOLDER = 'Mínimo 8 caracteres, 1 mayúscula y 1 número';

export const validatePassword = (value: string, requiredMessage = 'La contraseña es obligatoria.'): true | string => {
    if (!value) return requiredMessage;
    return PASSWORD_POLICY_REGEX.test(value) || PASSWORD_POLICY_MESSAGE;
};

export const validatePasswordConfirmation = (
    confirmation: string,
    password: string,
    { requiredMessage = 'Confirma tu contraseña.', mismatchMessage = 'Las contraseñas no coinciden.' } = {}
): true | string => {
    if (!confirmation) return requiredMessage;
    return confirmation === password || mismatchMessage;
};
