package com.mrbarber.cliente.features.loyalty.domain.repository

import com.mrbarber.cliente.features.loyalty.domain.model.LoyaltyStatus

interface LoyaltyRepository {
    suspend fun getLoyaltyStatus(clientId: String): Result<LoyaltyStatus>
}
