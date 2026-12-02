package com.mrbarber.cliente.features.loyalty.domain.usecase

import com.mrbarber.cliente.features.loyalty.domain.model.LoyaltyStatus
import com.mrbarber.cliente.features.loyalty.domain.repository.LoyaltyRepository
import javax.inject.Inject

class GetLoyaltyStatusUseCase @Inject constructor(
    private val repository: LoyaltyRepository
) {
    suspend operator fun invoke(clientId: String): Result<LoyaltyStatus> =
        repository.getLoyaltyStatus(clientId)
}
