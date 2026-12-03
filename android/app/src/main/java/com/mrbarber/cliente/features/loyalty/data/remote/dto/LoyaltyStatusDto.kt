package com.mrbarber.cliente.features.loyalty.data.remote.dto

import kotlinx.serialization.Serializable

/** Contenido de `data` en la respuesta de GET /api/clients/{id}/loyalty. */
@Serializable
data class LoyaltyStatusDto(
    val completedServicesCount: Int = 0,
    val threshold: Int = 0,
    val appointmentsUntilReward: Int = 0,
    val rewardAvailable: Boolean = false,
    val hasOpenRewardAppointment: Boolean = false,
    val rewardAppliesOnNextBooking: Boolean = false
)
