package com.mrbarber.cliente.core.navigation

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.mrbarber.cliente.core.datastore.SessionStorage
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.flow.flow
import kotlinx.coroutines.flow.stateIn
import javax.inject.Inject

/**
 * Decide la pantalla inicial: si hay una sesión de cliente guardada y vigente se abre Home, si no, Login.
 * Una sesión de personal guardada por una versión anterior de la app se borra: la app es solo para clientes.
 * Mientras se lee DataStore el valor es null.
 */
@HiltViewModel
class StartViewModel @Inject constructor(
    sessionStorage: SessionStorage
) : ViewModel() {

    val startDestination: StateFlow<Any?> = flow {
        val session = sessionStorage.session.first()
        val isClient = session?.user?.isClient == true
        if (session != null && !isClient) sessionStorage.clear()
        emit(if (isClient) HomeDestination else LoginDestination)
    }.stateIn(viewModelScope, SharingStarted.Eagerly, null)
}
