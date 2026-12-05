package com.mrbarber.cliente.core.util

import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class ValidatorsTest {

    @Test
    fun `acepta contraseñas que cumplen la politica`() {
        listOf("Password1", "ABCDEFG1", "Clave con espacios 9").forEach {
            assertTrue(it, Validators.isValidPassword(it))
        }
    }

    @Test
    fun `rechaza contraseñas que no cumplen la politica`() {
        // Vacía, corta, sin mayúscula y sin número.
        listOf("", "Passw1d", "password123", "Passwordd").forEach {
            assertFalse(it, Validators.isValidPassword(it))
        }
    }
}
