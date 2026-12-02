package com.mrbarber.cliente.features.loyalty.data.mapper

import com.mrbarber.cliente.features.loyalty.data.remote.dto.LoyaltyStatusDto
import com.mrbarber.cliente.features.loyalty.domain.model.LoyaltyStatus

fun LoyaltyStatusDto.toLoyaltyStatus(): LoyaltyStatus = LoyaltyStatus(
    completedServicesCount = completedServicesCount.coerceAtLeast(0),
    threshold = threshold.coerceAtLeast(0),
    appointmentsUntilReward = appointmentsUntilReward.coerceAtLeast(0),
    rewardAvailable = rewardAvailable,
    hasOpenRewardAppointment = hasOpenRewardAppointment,
    rewardAppliesOnNextBooking = rewardAppliesOnNextBooking
)
