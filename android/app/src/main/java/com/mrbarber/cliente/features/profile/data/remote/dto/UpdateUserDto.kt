package com.mrbarber.cliente.features.profile.data.remote.dto

import kotlinx.serialization.Serializable

/** Cuerpo de PUT /api/clients/{id}; el id va en la ruta. */
@Serializable
data class UpdateUserDto(
    val email: String,
    val phone: String,
    val firstName: String,
    val lastName: String,
    val birthDate: String,
    val gender: String
)
