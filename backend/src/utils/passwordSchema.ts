import { z } from 'zod';

/* RN-03: mínimo 8 caracteres, al menos una mayúscula y un número.
   La misma política vive en frontend/src/utils/passwordValidation.ts y en Validators.kt (Android). */
const PASSWORD_POLICY_REGEX = /^(?=.*[A-Z])(?=.*\d).{8,}$/;

export const PASSWORD_POLICY_MESSAGE = 'Password must have at least 8 characters, an uppercase letter and a number';

/**
 * Para todo campo donde se define una contraseña. El inicio de sesión no la usa: debe aceptar
 * contraseñas creadas antes de esta política.
 */
export const passwordSchema = z.string().regex(PASSWORD_POLICY_REGEX, PASSWORD_POLICY_MESSAGE);
