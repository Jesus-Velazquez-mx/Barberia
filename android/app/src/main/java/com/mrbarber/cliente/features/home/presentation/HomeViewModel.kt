package com.mrbarber.cliente.features.home.presentation

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.mrbarber.cliente.core.common.toUserMessage
import com.mrbarber.cliente.features.home.domain.usecase.GetCurrentUserUseCase
import com.mrbarber.cliente.features.loyalty.domain.usecase.GetLoyaltyStatusUseCase
import com.mrbarber.cliente.features.loyalty.presentation.LoyaltyCardState
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.Job
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.distinctUntilChanged
import kotlinx.coroutines.flow.map
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch
import javax.inject.Inject

@HiltViewModel
class HomeViewModel @Inject constructor(
    getCurrentUser: GetCurrentUserUseCase,
    private val getLoyaltyStatus: GetLoyaltyStatusUseCase
) : ViewModel() {

    // Vive en el ViewModel y no en la suscripción de la UI: al volver a Home se conserva el último estado
    // en lugar de reiniciarse en Loading.
    private val loyalty = MutableStateFlow<LoyaltyCardState>(LoyaltyCardState.Loading)
    private var clientId: String? = null
    private var loyaltyJob: Job? = null

    init {
        // Solo se consulta de nuevo si cambia el usuario, no cuando se editan sus datos de perfil.
        viewModelScope.launch {
            getCurrentUser()
                .map { it?.id }
                .distinctUntilChanged()
                .collect { id ->
                    clientId = id
                    loadLoyalty(showLoading = true)
                }
        }
    }

    // Si la sesión se borra (logout desde el perfil) o vence, el estado pasa a isLoggedOut y la UI regresa al login.
    val uiState: StateFlow<HomeUiState> = combine(getCurrentUser(), loyalty) { user, loyalty ->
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
        loadLoyalty(showLoading = true)
    }

    /**
     * Al volver a Home (por ejemplo, después de agendar la cita gratis) se actualiza la tarjeta.
     * Una actualización de rutina se descarta si ya hay una carga en curso, y si ya había datos
     * se actualiza sin spinner.
     */
    fun onScreenResumed() {
        if (loyaltyJob?.isActive == true) return
        loadLoyalty(showLoading = loyalty.value !is LoyaltyCardState.Loaded)
    }

    private fun loadLoyalty(showLoading: Boolean) {
        loyaltyJob?.cancel()
        val id = clientId
        if (id == null) {
            loyalty.value = LoyaltyCardState.Loading
            return
        }
        if (showLoading) loyalty.value = LoyaltyCardState.Loading
        loyaltyJob = viewModelScope.launch {
            getLoyaltyStatus(id)
                .onSuccess { loyalty.value = LoyaltyCardState.Loaded(it) }
                // Si una actualización silenciosa falla, se conservan los datos que ya se mostraban.
                .onFailure { if (showLoading) loyalty.value = LoyaltyCardState.Error(it.toUserMessage()) }
        }
    }
}
