package com.mrbarber.cliente.features.appointment.presentation.myappointments

import com.mrbarber.cliente.features.appointment.domain.model.Appointment

enum class MyAppointmentsTab { UPCOMING, HISTORY }

data class MyAppointmentsUiState(
    val selectedTab: MyAppointmentsTab = MyAppointmentsTab.UPCOMING,
    val isLoading: Boolean = false,
    val appointments: List<Appointment> = emptyList(),
    /** Citas pasadas o cerradas, de la más reciente a la más antigua. */
    val history: List<Appointment> = emptyList(),
    val isHistoryLoading: Boolean = false,
    /** Que falle el historial no impide ver ni manejar las próximas citas. */
    val historyError: String? = null,
    /** Nombres para mostrar en cada cita; la respuesta del backend solo trae ids. */
    val shopNames: Map<String, String> = emptyMap(),
    val serviceNames: Map<String, String> = emptyMap(),
    val shopAddresses: Map<String, String> = emptyMap(),
    /** Cita abierta en el detalle (próxima o del historial). */
    val selectedAppointment: Appointment? = null,
    val appointmentToCancel: Appointment? = null,
    /** Motivo opcional que se escribe en el diálogo de cancelar. */
    val cancelReason: String = "",
    val cancellingId: String? = null,
    /** La cita que se quiso cancelar ya no existe: se avisa con un diálogo. */
    val unavailableMessage: String? = null,
    val error: String? = null
)
