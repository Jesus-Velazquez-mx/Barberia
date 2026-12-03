package com.mrbarber.cliente.features.loyalty.data.repository

import com.mrbarber.cliente.core.network.safeApiCall
import com.mrbarber.cliente.features.loyalty.data.mapper.toLoyaltyStatus
import com.mrbarber.cliente.features.loyalty.data.remote.LoyaltyApi
import com.mrbarber.cliente.features.loyalty.domain.model.LoyaltyStatus
import com.mrbarber.cliente.features.loyalty.domain.repository.LoyaltyRepository
import kotlinx.serialization.json.Json
import javax.inject.Inject

class LoyaltyRepositoryImpl @Inject constructor(
    private val api: LoyaltyApi,
    private val json: Json
) : LoyaltyRepository {

    override suspend fun getLoyaltyStatus(clientId: String): Result<LoyaltyStatus> =
        safeApiCall(json) { api.getLoyaltyStatus(clientId) }.map { it.toLoyaltyStatus() }
}
