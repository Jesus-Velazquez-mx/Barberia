package com.mrbarber.cliente.features.loyalty.domain.model

/** Estado del programa de lealtad: cada cita completada suma una estrella hasta llegar a [threshold]. */
data class LoyaltyStatus(
    val completedServicesCount: Int,
    /** Citas completadas que se requieren para obtener un servicio gratis. */
    val threshold: Int,
    val appointmentsUntilReward: Int,
    /** El contador ya alcanzó el umbral. */
    val rewardAvailable: Boolean,
    /** Ya hay una cita agendada que lleva la recompensa. */
    val hasOpenRewardAppointment: Boolean,
    /** La próxima cita que se agende será gratis. */
    val rewardAppliesOnNextBooking: Boolean
) {
    /** Estrellas a pintar llenas; nunca más que el total. */
    val filledStars: Int get() = completedServicesCount.coerceIn(0, threshold)
}
