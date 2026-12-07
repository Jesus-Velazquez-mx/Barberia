package com.mrbarber.cliente.features.appointment.presentation

import androidx.lifecycle.SavedStateHandle
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import androidx.navigation.toRoute
import com.mrbarber.cliente.core.common.AppException
import com.mrbarber.cliente.core.common.toUserMessage
import com.mrbarber.cliente.core.navigation.AppointmentDestination
import com.mrbarber.cliente.features.appointment.domain.model.Appointment
import com.mrbarber.cliente.features.appointment.domain.model.AppointmentUpdate
import com.mrbarber.cliente.features.appointment.domain.model.BUSINESS_ZONE
import com.mrbarber.cliente.features.appointment.domain.model.NewAppointment
import com.mrbarber.cliente.features.appointment.domain.usecase.CreateAppointmentUseCase
import com.mrbarber.cliente.features.appointment.domain.usecase.GetAppointmentUseCase
import com.mrbarber.cliente.features.appointment.domain.usecase.GetAvailableTimesUseCase
import com.mrbarber.cliente.features.appointment.domain.usecase.GetBarbersUseCase
import com.mrbarber.cliente.features.appointment.domain.usecase.GetAppointmentCatalogUseCase
import com.mrbarber.cliente.features.appointment.domain.usecase.UpdateAppointmentUseCase
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.Job
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch
import java.time.DayOfWeek
import java.time.LocalDate
import java.time.LocalTime
import javax.inject.Inject

@HiltViewModel
class AppointmentViewModel @Inject constructor(
    savedStateHandle: SavedStateHandle,
    private val getAppointmentCatalogUseCase: GetAppointmentCatalogUseCase,
    private val getAppointmentUseCase: GetAppointmentUseCase,
    private val getBarbersUseCase: GetBarbersUseCase,
    private val getAvailableTimesUseCase: GetAvailableTimesUseCase,
    private val createAppointmentUseCase: CreateAppointmentUseCase,
    private val updateAppointmentUseCase: UpdateAppointmentUseCase
) : ViewModel() {

    /** Con id la pantalla modifica esa cita; sin id agenda una nueva. */
    private val appointmentId: String? = savedStateHandle.toRoute<AppointmentDestination>().appointmentId

    private val _uiState = MutableStateFlow(
        // El backend permite agendar desde hoy y hasta 30 días después; las sucursales cierran en domingo.
        AppointmentUiState(
            isRescheduling = appointmentId != null,
            availableDates = (0L..30L)
                .map { LocalDate.now(BUSINESS_ZONE).plusDays(it) }
                .filter { it.dayOfWeek != DayOfWeek.SUNDAY }
        )
    )
    val uiState: StateFlow<AppointmentUiState> = _uiState.asStateFlow()

    // Solo cuenta la respuesta de la última selección: una petición vieja se cancela al cambiar algo.
    private var barbersJob: Job? = null
    private var slotsJob: Job? = null

    init {
        loadCatalog()
    }

    fun loadCatalog() {
        _uiState.update { it.copy(isLoadingCatalog = true, loadError = null) }
        viewModelScope.launch {
            val catalog = getAppointmentCatalogUseCase().getOrElse { e ->
                _uiState.update { it.copy(isLoadingCatalog = false, loadError = e.toUserMessage()) }
                return@launch
            }
            _uiState.update { it.copy(shops = catalog.shops, services = catalog.services) }

            val appointment = appointmentId?.let { id ->
                getAppointmentUseCase(id).getOrElse { e ->
                    _uiState.update { state ->
                        if (e is AppException.NotFound) {
                            state.copy(isLoadingCatalog = false, appointmentUnavailableError = e.toUserMessage())
                        } else {
                            state.copy(isLoadingCatalog = false, loadError = e.toUserMessage())
                        }
                    }
                    return@launch
                }
            }

            _uiState.update { it.copy(isLoadingCatalog = false) }
            appointment?.let(::startEditing)
        }
    }

    /** Precarga la cita a modificar. La sucursal no se puede cambiar: el backend lo rechaza. */
    private fun startEditing(appointment: Appointment) {
        val date = appointment.scheduledStart.atZoneSameInstant(BUSINESS_ZONE).toLocalDate()
        // Al reagendar el backend cuenta los 30 días desde que se agendó la cita, no desde hoy.
        val lastDate = appointment.lastRescheduleDate
        _uiState.update { state ->
            val dates = state.availableDates.filter { lastDate == null || !it.isAfter(lastDate) }
            state.copy(
                availableDates = dates,
                editingAppointment = appointment,
                selectedShopId = appointment.shopId,
                selectedServiceIds = appointment.serviceIds.toSet(),
                selectedDate = date.takeIf { it in dates },
                notes = appointment.notes.orEmpty()
            )
        }
        loadBarbers(appointment.shopId)
        loadSlots()
    }

    /** Cada sucursal tiene sus propios barberos y horarios, así que se reinicia lo elegido después. */
    fun onShopSelected(id: String) {
        if (id == _uiState.value.selectedShopId || _uiState.value.isEditing) return
        edit {
            copy(
                selectedShopId = id,
                barbers = emptyList(),
                selectedBarberId = null,
                selectedTime = null,
                timesByBarber = emptyMap()
            )
        }
        loadBarbers(id)
        loadSlots()
    }

    /** Cambiar servicios cambia la duración total, y con ella los horarios disponibles. */
    fun onServiceToggled(id: String) {
        edit {
            val ids = if (id in selectedServiceIds) selectedServiceIds - id else selectedServiceIds + id
            copy(selectedServiceIds = ids, selectedTime = null, selectedBarberId = null)
        }
        loadSlots()
    }

    fun onDateSelected(date: LocalDate) {
        if (date == _uiState.value.selectedDate) return
        edit { copy(selectedDate = date, selectedTime = null, selectedBarberId = null) }
        loadSlots()
    }

    /** Se conserva el barbero elegido solo si también está libre en el nuevo horario. */
    fun onTimeSelected(time: LocalTime) = edit {
        val barberStillFree = selectedBarberId?.let { time in timesByBarber[it].orEmpty() } == true
        copy(selectedTime = time, selectedBarberId = selectedBarberId.takeIf { barberStillFree })
    }

    // Los horarios ya vienen de todos los barberos de la sucursal: elegir barbero no pide nada.
    fun onBarberSelected(id: String) = edit { copy(selectedBarberId = id) }

    private fun loadBarbers(shopId: String) {
        barbersJob?.cancel()
        _uiState.update { it.copy(isLoadingBarbers = true) }
        barbersJob = viewModelScope.launch {
            getBarbersUseCase(shopId)
                .onSuccess { barbers ->
                    _uiState.update { it.copy(isLoadingBarbers = false, barbers = barbers) }
                }
                .onFailure { e ->
                    _uiState.update { it.copy(isLoadingBarbers = false, error = e.toUserMessage()) }
                }
        }
    }

    /** Vuelve a pedir los horarios cuando cambia la sucursal, los servicios o el día. */
    private fun loadSlots() {
        slotsJob?.cancel()
        val state = _uiState.value
        val shopId = state.selectedShopId
        val date = state.selectedDate
        if (shopId == null || date == null || state.selectedServiceIds.isEmpty()) {
            _uiState.update { it.copy(isLoadingSlots = false, timesByBarber = emptyMap()) }
            return
        }

        _uiState.update { it.copy(isLoadingSlots = true, timesByBarber = emptyMap()) }
        slotsJob = viewModelScope.launch {
            getAvailableTimesUseCase(shopId, date, state.selectedServiceIds)
                .onSuccess { times ->
                    _uiState.update { it.copy(isLoadingSlots = false, timesByBarber = times) }
                }
                .onFailure { e ->
                    _uiState.update { it.copy(isLoadingSlots = false, error = e.toAppointmentMessage()) }
                }
        }
    }

    fun onNotesChanged(notes: String) = edit { copy(notes = notes.take(Appointment.MAX_NOTES_LENGTH)) }

    /** El botón no envía nada: primero se pide confirmar en un modal. */
    fun onConfirmClick() {
        if (!_uiState.value.canConfirm) return
        _uiState.update { it.copy(showConfirmDialog = true, error = null) }
    }

    fun onConfirmDialogDismiss() = _uiState.update { it.copy(showConfirmDialog = false) }

    fun onConfirmDialogAccept() {
        _uiState.update { it.copy(showConfirmDialog = false) }
        submit()
    }

    private fun submit() {
        val state = _uiState.value
        if (!state.canConfirm) return
        state.editingAppointment?.let { original -> return submitUpdate(state, original) }
        val barberId = state.selectedBarberId ?: return
        val date = state.selectedDate ?: return
        val time = state.selectedTime ?: return

        val newAppointment = NewAppointment(
            barberId = barberId,
            serviceIds = state.selectedServiceIds.toList(),
            // La fecha y hora elegidas son hora local de la sucursal, no del dispositivo.
            scheduledStart = date.atTime(time).atZone(BUSINESS_ZONE).toOffsetDateTime(),
            notes = state.notes
        )

        _uiState.update { it.copy(isSubmitting = true, error = null) }
        viewModelScope.launch {
            createAppointmentUseCase(newAppointment)
                .onSuccess { appointment ->
                    _uiState.update { it.copy(isSubmitting = false, createdAppointment = appointment) }
                }
                .onFailure { e ->
                    _uiState.update {
                        it.copy(
                            isSubmitting = false,
                            selectedTime = null,
                            selectedBarberId = null,
                            error = e.toAppointmentMessage()
                        )
                    }
                    // El horario elegido pudo haberse ocupado: se refresca la lista para que ya no aparezca.
                    if (e is AppException.Http && e.code in listOf(409, 422)) loadSlots()
                }
        }
    }

    /**
     * Solo se envía lo que cambió. Sin horario nuevo se conservan el horario y el barbero actuales;
     * con horario nuevo se envía también el barbero libre en él.
     */
    private fun submitUpdate(state: AppointmentUiState, original: Appointment) {
        val date = state.selectedDate
        val time = state.selectedTime
        val newStart = if (date != null && time != null) {
            date.atTime(time).atZone(BUSINESS_ZONE).toOffsetDateTime()
        } else null
        val serviceIds = state.selectedServiceIds.toList()

        val update = AppointmentUpdate(
            barberId = state.selectedBarberId.takeIf { newStart != null },
            serviceIds = serviceIds.takeIf { it.toSet() != original.serviceIds.toSet() },
            scheduledStart = newStart,
            notes = state.notes.trim().takeIf { it != original.notes.orEmpty() }
        )

        _uiState.update { it.copy(isSubmitting = true, error = null) }
        viewModelScope.launch {
            updateAppointmentUseCase(original.id, update)
                .onSuccess { appointment ->
                    _uiState.update { it.copy(isSubmitting = false, updatedAppointment = appointment) }
                }
                .onFailure { e ->
                    if (e is AppException.Http && e.code == 404) return@onFailure checkStillExists(original.id, e)
                    // Solo si el horario se ocupó o ya no es válido se descarta lo elegido; con otros errores
                    // (sin red, 403, validación) el usuario puede reintentar con la misma selección.
                    val slotRejected = e is AppException.Http && e.code in listOf(409, 422)
                    _uiState.update {
                        it.copy(
                            isSubmitting = false,
                            selectedTime = it.selectedTime.takeUnless { slotRejected },
                            selectedBarberId = it.selectedBarberId.takeUnless { slotRejected },
                            error = e.toAppointmentMessage()
                        )
                    }
                    if (slotRejected) loadSlots()
                }
        }
    }

    /**
     * Un 404 al guardar puede ser la propia cita (se borró o canceló mientras se editaba) o el barbero o
     * algún servicio. Se vuelve a buscar la cita para distinguirlo: si ya no está, se avisa con
     * AppointmentUnavailableDialog; si sigue, el problema es lo elegido.
     */
    private fun checkStillExists(id: String, saveError: Throwable) {
        viewModelScope.launch {
            val lookup = getAppointmentUseCase(id)
            _uiState.update { state ->
                if (lookup.exceptionOrNull() is AppException.NotFound) {
                    state.copy(isSubmitting = false, appointmentUnavailableError = lookup.exceptionOrNull()?.toUserMessage())
                } else {
                    state.copy(isSubmitting = false, error = saveError.toAppointmentMessage())
                }
            }
        }
    }

    private fun edit(transform: AppointmentUiState.() -> AppointmentUiState) {
        _uiState.update { it.transform().copy(error = null) }
    }

    private fun Throwable.toAppointmentMessage(): String = when {
        this is AppException.Http && code == 403 && _uiState.value.isEditing ->
            "Solo puedes reagendar una cita con ${Appointment.MIN_HOURS_BEFORE} horas o más de anticipación"
        this is AppException.Http && code == 404 ->
            "La sucursal, el barbero o algún servicio ya no está disponible"
        this is AppException.Http && code == 409 -> "Ese horario acaba de ocuparse, elige otro"
        this is AppException.Http && code == 422 -> "La fecha elegida ya no se puede agendar"
        else -> toUserMessage()
    }
}
