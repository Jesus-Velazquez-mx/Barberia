package com.mrbarber.cliente.features.loyalty.data.remote

import com.mrbarber.cliente.core.network.ApiResponse
import com.mrbarber.cliente.features.loyalty.data.remote.dto.LoyaltyStatusDto
import retrofit2.http.GET
import retrofit2.http.Path

interface LoyaltyApi {

    /** Un cliente solo puede consultar su propio estado (el id del cliente es su id de usuario). */
    @GET("api/clients/{id}/loyalty")
    suspend fun getLoyaltyStatus(@Path("id") clientId: String): ApiResponse<LoyaltyStatusDto>
}
