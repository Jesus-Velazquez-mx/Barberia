package com.mrbarber.cliente.features.profile.data.remote

import com.mrbarber.cliente.core.network.ApiResponse
import com.mrbarber.cliente.features.profile.data.remote.dto.UpdateUserDto
import com.mrbarber.cliente.features.profile.data.remote.dto.UserResponseDto
import kotlinx.serialization.json.JsonElement
import retrofit2.http.Body
import retrofit2.http.DELETE
import retrofit2.http.PUT
import retrofit2.http.Path

/**
 * El cliente gestiona su perfil con /api/clients/{id}: a diferencia de /api/users, el borrado
 * responde 409 si tiene citas agendadas, reagendadas o iniciadas.
 */
interface UserApi {

    @PUT("api/clients/{id}")
    suspend fun updateUser(@Path("id") id: String, @Body body: UpdateUserDto): ApiResponse<UserResponseDto>

    @DELETE("api/clients/{id}")
    suspend fun deleteUser(@Path("id") id: String): ApiResponse<JsonElement>
}
