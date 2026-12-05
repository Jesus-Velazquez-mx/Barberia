import { describe, expect, test } from '@jest/globals';
import { passwordSchema } from '../src/utils/passwordSchema.js';

describe('passwordSchema', () => {
    test.each(['Password1', 'ABCDEFG1', 'Clave con espacios 9'])('acepta "%s"', (password) => {
        expect(passwordSchema.safeParse(password).success).toBe(true);
    });

    test.each([
        ['vacía', ''],
        ['con menos de 8 caracteres', 'Passw1d'],
        ['sin mayúscula', 'password123'],
        ['sin número', 'Passwordd'],
    ])('rechaza una contraseña %s', (_case, password) => {
        expect(passwordSchema.safeParse(password).success).toBe(false);
    });
});
