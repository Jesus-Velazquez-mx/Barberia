package com.mrbarber.cliente.features.login.data.repository

import com.mrbarber.cliente.core.common.AppException
import com.mrbarber.cliente.core.datastore.Session
import com.mrbarber.cliente.core.datastore.SessionStorage
import com.mrbarber.cliente.core.datastore.SessionUser
import com.mrbarber.cliente.core.network.safeApiCall
import com.mrbarber.cliente.features.login.data.mapper.toDomain
import com.mrbarber.cliente.features.login.data.mapper.toRequestDto
import com.mrbarber.cliente.features.login.data.mapper.toSessionUser
import com.mrbarber.cliente.features.login.data.remote.AuthApi
import com.mrbarber.cliente.features.login.data.remote.dto.LoginRequestDto
import com.mrbarber.cliente.features.login.data.remote.dto.LoginResponseDto
import com.mrbarber.cliente.features.login.domain.model.NewUser
import com.mrbarber.cliente.features.login.domain.model.User
import com.mrbarber.cliente.features.login.domain.repository.AuthRepository
import kotlinx.serialization.json.Json
import javax.inject.Inject

class AuthRepositoryImpl @Inject constructor(
    private val api: AuthApi,
    private val sessionStorage: SessionStorage,
    private val json: Json
) : AuthRepository {

    // La app es solo para clientes: al personal (recepción, gerencia) no se le guarda la sesión.
    override suspend fun login(email: String, password: String): Result<User> =
        safeApiCall(json) { api.login(LoginRequestDto(email, password)) }
            .mapCatching { response ->
                if (response.user.role != SessionUser.CLIENT_ROLE) throw AppException.Validation(STAFF_NOT_ALLOWED_MESSAGE)
                response.saveSession()
            }

    override suspend fun register(newUser: NewUser): Result<User> =
        safeApiCall(json) { api.register(newUser.toRequestDto()) }
            .map { it.saveSession() }

    private suspend fun LoginResponseDto.saveSession(): User {
        sessionStorage.save(Session(token, user.toSessionUser()))
        return user.toDomain()
    }

    companion object {
        const val STAFF_NOT_ALLOWED_MESSAGE =
            "Esta app es solo para clientes. El personal debe usar el panel web de la barbería."
    }
}
