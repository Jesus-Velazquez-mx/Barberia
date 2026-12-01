package com.mrbarber.cliente.features.home.presentation

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.mrbarber.cliente.core.common.toUserMessage
import com.mrbarber.cliente.features.home.domain.usecase.GetCurrentUserUseCase
import com.mrbarber.cliente.features.loyalty.domain.usecase.GetLoyaltyStatusUseCase
import com.mrbarber.cliente.features.loyalty.presentation.LoyaltyCardState
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.ExperimentalCoroutinesApi
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.distinctUntilChanged
import kotlinx.coroutines.flow.flatMapLatest
import kotlinx.coroutines.flow.flow
import kotlinx.coroutines.flow.flowOf
import kotlinx.coroutines.flow.map
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.flow.update
import javax.inject.Inject

@OptIn(ExperimentalCoroutinesApi::class)
@HiltViewModel
class HomeViewModel @Inject constructor(
    getCurrentUser: GetCurrentUserUseCase,
    private val getLoyaltyStatus: GetLoyaltyStatusUseCase
) : ViewModel() {

    /** Cada incremento vuelve a pedir el estado de lealtad (botón "Reintentar"). */
    private val loyaltyRefresh = MutableStateFlow(0)

    private val currentUser = getCurrentUser()

    // Solo se consulta de nuevo si cambia el usuario, no cuando se editan sus datos de perfil.
    private val loyalty: Flow<LoyaltyCardState> = currentUser
        .map { it?.id }
        .distinctUntilChanged()
        .combine(loyaltyRefresh) { clientId, _ -> clientId }
        .flatMapLatest { clientId ->
            if (clientId == null) {
                flowOf<LoyaltyCardState>(LoyaltyCardState.Loading)
            } else {
                flow<LoyaltyCardState> {
                    emit(LoyaltyCardState.Loading)
                    emit(
                        getLoyaltyStatus(clientId).fold(
                            onSuccess = { LoyaltyCardState.Loaded(it) },
                            onFailure = { LoyaltyCardState.Error(it.toUserMessage()) }
                        )
                    )
                }
            }
        }

    // Si la sesión se borra (logout desde el perfil) o vence, el estado pasa a isLoggedOut y la UI regresa al login.
    val uiState: StateFlow<HomeUiState> = combine(currentUser, loyalty) { user, loyalty ->
        if (user == null) {
            HomeUiState(isLoading = false, isLoggedOut = true)
        } else {
            HomeUiState(
                isLoading = false,
                userName = "${user.firstName} ${user.lastName}",
                loyalty = loyalty
            )
        }
    }.stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), HomeUiState())

    fun onRetryLoyalty() {
        loyaltyRefresh.update { it + 1 }
    }
}
