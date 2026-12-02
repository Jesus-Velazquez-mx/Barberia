package com.mrbarber.cliente.features.home.presentation

import com.mrbarber.cliente.features.loyalty.presentation.LoyaltyCardState

data class HomeUiState(
    val isLoading: Boolean = true,
    val userName: String = "",
    val isLoggedOut: Boolean = false,
    val loyalty: LoyaltyCardState = LoyaltyCardState.Loading
)
