package com.mrbarber.cliente.core.util

object Validators {
    private val EMAIL_REGEX = Regex("""^[^@\s]+@[^@\s]+\.[^@\s]+$""")

    /* RN-03: mínimo 8 caracteres, al menos una mayúscula y un número.
       La misma política vive en el backend (passwordSchema.ts) y en la web (passwordValidation.ts). */
    private val PASSWORD_POLICY_REGEX = Regex("""^(?=.*[A-Z])(?=.*\d).{8,}$""")

    const val PASSWORD_POLICY_MESSAGE =
        "La contraseña debe tener al menos 8 caracteres, una mayúscula y un número"
    const val PASSWORD_POLICY_HINT = "Mínimo 8 caracteres, 1 mayúscula y 1 número"

    fun isValidEmail(value: String): Boolean = EMAIL_REGEX.matches(value)

    /** Solo para contraseñas nuevas: el inicio de sesión acepta las anteriores a esta política. */
    fun isValidPassword(value: String): Boolean = PASSWORD_POLICY_REGEX.matches(value)
}
