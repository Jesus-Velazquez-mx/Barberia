package com.mrbarber.cliente.features.appointment.data.remote.dto

import kotlinx.serialization.Serializable
import kotlin.String
import kotlin.collections.List

/** Contenido de `data` en la respuesta de POST /api/appointments.  */

@Serializable
data class AppointmentResponseDto(
    val id: String,
    val shopId: String,
    val barberId: String,
    val status: String,
    val scheduledStart: String,
    val scheduledEnd: String,
    val notes: String? = null,
    val services: List<AppointmentServiceDto> = emptyList(),
    val createdAt: String? = null,
    /** Puede venir null si el barbero ya no existe. */
    val barber: AppointmentBarberDto? = null,
    val cancellationReason: String? = null,
    val rewardDiscount: RewardDiscountDto? = null,
    /** Total a pagar con el descuento de recompensa ya aplicado. */
    val amountDue: Double? = null
)

@Serializable
data class AppointmentBarberDto(
    val id: String,
    val firstName: String,
    val lastName: String
)

@Serializable
data class RewardDiscountDto(
    val serviceId: String,
    val amount: Double
)

@Serializable
data class AppointmentServiceDto(
    val serviceId: String,
    val priceAtBooking: Double,
    val durationMinutesAtBooking: Int
)