package com.mrbarber.cliente.features.appointment.presentation

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Checkbox
import androidx.compose.material3.CheckboxDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.DropdownMenuItem
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.ExposedDropdownMenuAnchorType
import androidx.compose.material3.ExposedDropdownMenuBox
import androidx.compose.material3.ExposedDropdownMenuDefaults
import androidx.compose.material3.FilterChip
import androidx.compose.material3.FilterChipDefaults
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.hilt.lifecycle.viewmodel.compose.hiltViewModel
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.mrbarber.cliente.features.appointment.domain.model.Appointment as BookedAppointment
import com.mrbarber.cliente.features.appointment.domain.model.BUSINESS_ZONE
import com.mrbarber.cliente.features.appointment.domain.model.Barber
import com.mrbarber.cliente.features.appointment.domain.model.OfferedService
import com.mrbarber.cliente.features.appointment.domain.model.Shop
import com.mrbarber.cliente.ui.components.BackButton
import com.mrbarber.cliente.ui.components.InitialsAvatar
import com.mrbarber.cliente.ui.components.ConfirmDialog
import com.mrbarber.cliente.ui.components.LoadingButton
import com.mrbarber.cliente.ui.components.SectionCard
import com.mrbarber.cliente.ui.theme.Dorado
import com.mrbarber.cliente.ui.theme.GrisClaro
import com.mrbarber.cliente.ui.theme.GrisOscuro
import com.mrbarber.cliente.ui.theme.MrBarberTheme
import com.mrbarber.cliente.ui.theme.Negro
import java.text.NumberFormat
import java.time.LocalDate
import java.time.LocalTime
import java.time.format.DateTimeFormatter
import java.util.Locale

@Composable
fun AppointmentRoute(
    onBack: () -> Unit,
    onAppointmentCreated: () -> Unit,
    modifier: Modifier = Modifier,
    viewModel: AppointmentViewModel = hiltViewModel()
) {
    val state by viewModel.uiState.collectAsStateWithLifecycle()

    // Se confirma la cita al usuario antes de salir de la pantalla.
    state.createdAppointment?.let { appointment ->
        AppointmentSavedDialog(
            title = "¡Cita agendada!",
            appointment = appointment,
            shopName = state.selectedShop?.name,
            barberName = state.selectedBarber?.name,
            onDismiss = onAppointmentCreated
        )
    }

    state.updatedAppointment?.let { appointment ->
        AppointmentSavedDialog(
            title = "¡Cita reagendada!",
            appointment = appointment,
            shopName = state.selectedShop?.name,
            barberName = (state.selectedBarber ?: state.currentBarber)?.name,
            onDismiss = onAppointmentCreated
        )
    }

    if (state.showConfirmDialog) {
        AppointmentConfirmDialog(
            state = state,
            onDismiss = viewModel::onConfirmDialogDismiss,
            onConfirm = viewModel::onConfirmDialogAccept
        )
    }

    // Al aceptar se vuelve a "Mis citas", que se recarga sola y ya no muestra esa cita.
    state.appointmentUnavailableError?.let { message ->
        AppointmentUnavailableDialog(message = message, onAccept = onBack)
    }

    Appointment(
        state = state,
        onBack = onBack,
        onRetryCatalog = viewModel::loadCatalog,
        onShopSelected = viewModel::onShopSelected,
        onServiceToggled = viewModel::onServiceToggled,
        onBarberSelected = viewModel::onBarberSelected,
        onDateSelected = viewModel::onDateSelected,
        onTimeSelected = viewModel::onTimeSelected,
        onNotesChanged = viewModel::onNotesChanged,
        onConfirmClick = viewModel::onConfirmClick,
        modifier = modifier
    )
}

@Composable
fun Appointment(
    state: AppointmentUiState,
    onBack: () -> Unit,
    onRetryCatalog: () -> Unit,
    onShopSelected: (String) -> Unit,
    onServiceToggled: (String) -> Unit,
    onBarberSelected: (String) -> Unit,
    onDateSelected: (LocalDate) -> Unit,
    onTimeSelected: (LocalTime) -> Unit,
    onNotesChanged: (String) -> Unit,
    onConfirmClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    Surface(
        modifier = modifier.fillMaxSize(),
        color = MaterialTheme.colorScheme.background
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .imePadding()
                .verticalScroll(rememberScrollState())
                .padding(horizontal = 24.dp, vertical = 8.dp),
        ) {
            BackButton(onClick = onBack, enabled = !state.isSubmitting)

            Spacer(Modifier.height(8.dp))

            Text(
                if (state.isRescheduling) "REAGENDAR CITA" else "AGENDAR CITA",
                fontSize = 26.sp,
                fontWeight = FontWeight.Bold,
                textAlign = TextAlign.Center,
                modifier = Modifier.fillMaxWidth()
            )

            Spacer(Modifier.height(24.dp))

            if (state.isLoadingCatalog) {
                Box(modifier = Modifier.fillMaxWidth().padding(32.dp), contentAlignment = Alignment.Center) {
                    CircularProgressIndicator(color = Dorado)
                }
                return@Column
            }

            // Sin la cita no hay nada que editar: el aviso lo da AppointmentUnavailableDialog.
            if (state.appointmentUnavailableError != null) return@Column

            state.loadError?.let { message ->
                LoadError(message = message, onRetry = onRetryCatalog)
                return@Column
            }

            // Al modificar no se puede cambiar de sucursal: hay que cancelar y agendar otra cita.
            SectionCard(title = "1. Sucursal") {
                ShopDropdown(
                    shops = state.shops,
                    selectedShop = state.selectedShop,
                    enabled = !state.isSubmitting && !state.isEditing,
                    onShopSelected = onShopSelected
                )
                if (state.isEditing) {
                    Text(
                        "Para cambiar de sucursal cancela esta cita y agenda una nueva.",
                        fontSize = 12.sp,
                        color = GrisClaro
                    )
                }
            }

            Spacer(Modifier.height(16.dp))

            SectionCard(title = "2. Servicios") {
                state.services.forEach { service ->
                    ServiceRow(
                        service = service,
                        selected = service.id in state.selectedServiceIds,
                        enabled = !state.isSubmitting,
                        onToggle = { onServiceToggled(service.id) }
                    )
                }
                if (state.selectedServiceIds.isNotEmpty()) {
                    HorizontalDivider(color = GrisClaro.copy(alpha = 0.3f))
                    Row(modifier = Modifier.fillMaxWidth()) {
                        Text(
                            "Total · ${state.totalDurationMinutes} min",
                            color = GrisClaro,
                            fontSize = 14.sp,
                            modifier = Modifier.weight(1f)
                        )
                        Text(
                            state.totalPrice.toCurrency(),
                            color = Dorado,
                            fontSize = 16.sp,
                            fontWeight = FontWeight.Bold
                        )
                    }
                }
            }

            Spacer(Modifier.height(16.dp))

            // Día, horario y barbero solo se habilitan con sucursal y servicios elegidos.
            if (!state.canChooseSchedule) {
                LockedHint("Selecciona una sucursal y al menos un servicio para elegir día, horario y barbero.")
            }

            AnimatedVisibility(visible = state.canChooseSchedule) {
                Column {
                    SectionCard(title = "3. Día y horario") {
                        state.editingAppointment?.let { original ->
                            CurrentScheduleHint(
                                appointment = original,
                                barberName = state.currentBarber?.name
                            )
                        }
                        Text("Día", fontSize = 14.sp, color = GrisClaro)
                        Row(
                            modifier = Modifier.horizontalScroll(rememberScrollState()),
                            horizontalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            state.availableDates.forEach { date ->
                                DateItem(
                                    date = date,
                                    selected = date == state.selectedDate,
                                    enabled = !state.isSubmitting,
                                    onClick = { onDateSelected(date) }
                                )
                            }
                        }

                        Text("Horario", fontSize = 14.sp, color = GrisClaro)
                        TimeSlots(
                            state = state,
                            onTimeSelected = onTimeSelected
                        )
                    }

                    Spacer(Modifier.height(16.dp))

                    // Solo se ofrecen los barberos libres en el horario elegido.
                    SectionCard(title = "4. Barbero") {
                        when {
                            state.selectedTime == null && state.isEditing ->
                                Text(
                                    "Se conserva ${state.currentBarber?.name ?: "el barbero actual"}. " +
                                        "Elige otro horario para cambiar de barbero.",
                                    fontSize = 13.sp,
                                    color = GrisClaro
                                )

                            state.selectedTime == null ->
                                Text(
                                    "Elige un horario para ver los barberos disponibles.",
                                    fontSize = 13.sp,
                                    color = GrisClaro
                                )

                            state.isLoadingBarbers ->
                                Box(modifier = Modifier.fillMaxWidth(), contentAlignment = Alignment.Center) {
                                    CircularProgressIndicator(color = Dorado, modifier = Modifier.size(28.dp))
                                }

                            state.availableBarbers.isEmpty() ->
                                Text(
                                    "No hay barberos disponibles en este horario.",
                                    fontSize = 13.sp,
                                    color = GrisClaro
                                )

                            else ->
                                Row(
                                    modifier = Modifier.horizontalScroll(rememberScrollState()),
                                    horizontalArrangement = Arrangement.spacedBy(12.dp)
                                ) {
                                    state.availableBarbers.forEach { barber ->
                                        BarberItem(
                                            barber = barber,
                                            selected = barber.id == state.selectedBarberId,
                                            enabled = !state.isSubmitting,
                                            onClick = { onBarberSelected(barber.id) }
                                        )
                                    }
                                }
                        }
                    }

                    Spacer(Modifier.height(16.dp))

                    SectionCard(title = "5. Notas (opcional)") {
                        OutlinedTextField(
                            value = state.notes,
                            onValueChange = onNotesChanged,
                            enabled = !state.isSubmitting,
                            placeholder = { Text("Ej. Degradado bajo, sin barba") },
                            supportingText = {
                                Text("${state.notes.length}/${BookedAppointment.MAX_NOTES_LENGTH}", color = GrisClaro)
                            },
                            minLines = 2,
                            maxLines = 5,
                            shape = RoundedCornerShape(8.dp),
                            modifier = Modifier.fillMaxWidth()
                        )
                    }

                    Spacer(Modifier.height(16.dp))

                    AppointmentSummary(state = state)

                    state.error?.let {
                        Spacer(Modifier.height(12.dp))
                        Text(text = it, color = MaterialTheme.colorScheme.error, fontSize = 13.sp)
                    }

                    Spacer(Modifier.height(16.dp))

                    LoadingButton(
                        text = if (state.isEditing) "GUARDAR CAMBIOS" else "CONFIRMAR CITA",
                        onClick = onConfirmClick,
                        enabled = state.canConfirm,
                        isLoading = state.isSubmitting
                    )
                }
            }

            Spacer(Modifier.height(24.dp))
        }
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun ShopDropdown(
    shops: List<Shop>,
    selectedShop: Shop?,
    enabled: Boolean,
    onShopSelected: (String) -> Unit
) {
    var expanded by remember { mutableStateOf(false) }

    ExposedDropdownMenuBox(
        expanded = expanded,
        onExpandedChange = { if (enabled) expanded = it }
    ) {
        OutlinedTextField(
            value = selectedShop?.name.orEmpty(),
            onValueChange = {},
            readOnly = true,
            enabled = enabled,
            label = { Text("Selecciona una sucursal") },
            supportingText = selectedShop?.let { { Text(it.address, color = GrisClaro) } },
            trailingIcon = { ExposedDropdownMenuDefaults.TrailingIcon(expanded = expanded) },
            shape = RoundedCornerShape(8.dp),
            modifier = Modifier
                .menuAnchor(ExposedDropdownMenuAnchorType.PrimaryNotEditable, enabled)
                .fillMaxWidth()
        )
        ExposedDropdownMenu(
            expanded = expanded,
            onDismissRequest = { expanded = false }
        ) {
            shops.forEach { shop ->
                DropdownMenuItem(
                    text = {
                        Column {
                            Text(shop.name, fontWeight = FontWeight.Bold)
                            Text(shop.address, fontSize = 12.sp, color = GrisClaro)
                        }
                    },
                    onClick = {
                        expanded = false
                        onShopSelected(shop.id)
                    }
                )
            }
        }
    }
}

@Composable
private fun ServiceRow(
    service: OfferedService,
    selected: Boolean,
    enabled: Boolean,
    onToggle: () -> Unit
) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(8.dp))
            .border(
                BorderStroke(1.dp, if (selected) Dorado else GrisClaro.copy(alpha = 0.3f)),
                RoundedCornerShape(8.dp)
            )
            .clickable(enabled = enabled, onClick = onToggle)
            .padding(horizontal = 4.dp, vertical = 4.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Checkbox(
            checked = selected,
            onCheckedChange = { onToggle() },
            enabled = enabled,
            colors = CheckboxDefaults.colors(checkedColor = Dorado, checkmarkColor = Negro)
        )
        Column(modifier = Modifier.weight(1f)) {
            Text(service.name, fontSize = 15.sp, fontWeight = FontWeight.Bold)
            Text("${service.durationMinutes} min", fontSize = 12.sp, color = GrisClaro)
        }
        Text(
            service.price.toCurrency(),
            color = Dorado,
            fontWeight = FontWeight.Bold,
            modifier = Modifier.padding(end = 12.dp)
        )
    }
}

@Composable
private fun BarberItem(
    barber: Barber,
    selected: Boolean,
    enabled: Boolean,
    onClick: () -> Unit
) {
    Column(
        modifier = Modifier
            .width(84.dp)
            .clip(RoundedCornerShape(12.dp))
            .clickable(enabled = enabled, onClick = onClick)
            .padding(vertical = 8.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        InitialsAvatar(
            name = barber.name,
            size = 60.dp,
            fontSize = 20.sp,
            containerColor = if (selected) Dorado else Negro,
            contentColor = if (selected) Negro else Dorado,
            borderColor = if (selected) Dorado else GrisClaro.copy(alpha = 0.4f)
        )
        Spacer(Modifier.height(6.dp))
        Text(
            barber.name,
            fontSize = 13.sp,
            color = if (selected) Dorado else Color.Unspecified,
            fontWeight = if (selected) FontWeight.Bold else FontWeight.Normal,
            textAlign = TextAlign.Center,
            maxLines = 2
        )
    }
}

@Composable
private fun DateItem(
    date: LocalDate,
    selected: Boolean,
    enabled: Boolean,
    onClick: () -> Unit
) {
    Column(
        modifier = Modifier
            .width(60.dp)
            .clip(RoundedCornerShape(12.dp))
            .background(if (selected) Dorado else Negro)
            .border(
                1.dp,
                if (selected) Dorado else GrisClaro.copy(alpha = 0.3f),
                RoundedCornerShape(12.dp)
            )
            .clickable(enabled = enabled, onClick = onClick)
            .padding(vertical = 10.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        val contentColor = if (selected) Negro else GrisClaro
        Text(date.format(DAY_OF_WEEK_FORMAT).uppercase(), fontSize = 12.sp, color = contentColor)
        Text(
            date.dayOfMonth.toString(),
            fontSize = 20.sp,
            fontWeight = FontWeight.Bold,
            color = if (selected) Negro else Color.Unspecified
        )
        Text(date.format(MONTH_FORMAT).uppercase(), fontSize = 12.sp, color = contentColor)
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun TimeSlots(
    state: AppointmentUiState,
    onTimeSelected: (LocalTime) -> Unit
) {
    when {
        state.selectedDate == null ->
            Text(
                "Elige un día para ver los horarios disponibles.",
                fontSize = 13.sp,
                color = GrisClaro
            )

        state.isLoadingSlots ->
            Box(modifier = Modifier.fillMaxWidth(), contentAlignment = Alignment.Center) {
                CircularProgressIndicator(color = Dorado, modifier = Modifier.size(28.dp))
            }

        state.timeSlots.isEmpty() ->
            Text("No hay horarios disponibles para este día.", fontSize = 13.sp, color = GrisClaro)

        else ->
            FlowRow(
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                verticalArrangement = Arrangement.spacedBy(4.dp)
            ) {
                state.timeSlots.forEach { time ->
                    FilterChip(
                        selected = time == state.selectedTime,
                        onClick = { onTimeSelected(time) },
                        enabled = !state.isSubmitting,
                        label = { Text(time.format(TIME_FORMAT)) },
                        colors = FilterChipDefaults.filterChipColors(
                            selectedContainerColor = Dorado,
                            selectedLabelColor = Negro
                        )
                    )
                }
            }
    }
}

@Composable
private fun AppointmentSummary(state: AppointmentUiState) {
    // Al modificar sin elegir horario nuevo, se muestran la fecha, hora y barbero que se conservan.
    val keptStart = state.editingAppointment
        ?.takeIf { state.selectedTime == null }
        ?.scheduledStart?.atZoneSameInstant(BUSINESS_ZONE)
    val date = keptStart?.toLocalDate() ?: state.selectedDate
    val time = keptStart?.toLocalTime() ?: state.selectedTime
    val barber = if (keptStart != null) state.currentBarber else state.selectedBarber

    SectionCard(title = "Resumen") {
        SummaryRow("Sucursal", state.selectedShop?.name)
        SummaryRow("Servicios", state.selectedServices.joinToString { it.name }.ifEmpty { null })
        SummaryRow("Fecha", date?.format(FULL_DATE_FORMAT)?.replaceFirstChar { it.uppercase() })
        SummaryRow("Hora", time?.format(TIME_FORMAT))
        SummaryRow("Barbero", barber?.name)
        HorizontalDivider(color = GrisClaro.copy(alpha = 0.3f))
        Row(modifier = Modifier.fillMaxWidth()) {
            Text("Total", fontWeight = FontWeight.Bold, modifier = Modifier.weight(1f))
            Text(state.totalPrice.toCurrency(), color = Dorado, fontWeight = FontWeight.Bold)
        }
    }
}

@Composable
private fun SummaryRow(label: String, value: String?) {
    Row(modifier = Modifier.fillMaxWidth()) {
        Text(label, fontSize = 14.sp, color = GrisClaro, modifier = Modifier.width(96.dp))
        Text(
            value ?: "—",
            fontSize = 14.sp,
            color = if (value == null) GrisClaro else Color.Unspecified,
            modifier = Modifier.weight(1f)
        )
    }
}

@Composable
private fun LockedHint(text: String) {
    Card(
        modifier = Modifier.fillMaxWidth(),
        shape = RoundedCornerShape(16.dp),
        colors = CardDefaults.cardColors(containerColor = GrisOscuro.copy(alpha = 0.5f)),
        border = BorderStroke(1.dp, GrisClaro.copy(alpha = 0.2f))
    ) {
        Text(
            text,
            fontSize = 14.sp,
            color = GrisClaro,
            textAlign = TextAlign.Center,
            modifier = Modifier
                .fillMaxWidth()
                .padding(20.dp)
        )
    }
}

@Composable
private fun LoadError(message: String, onRetry: () -> Unit) {
    Column(
        modifier = Modifier.fillMaxWidth().padding(vertical = 32.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Text(message, color = MaterialTheme.colorScheme.error, fontSize = 14.sp, textAlign = TextAlign.Center)
        Spacer(Modifier.height(12.dp))
        TextButton(onClick = onRetry) {
            Text("REINTENTAR", color = Dorado, fontWeight = FontWeight.Bold)
        }
    }
}

@Composable
private fun CurrentScheduleHint(appointment: BookedAppointment, barberName: String?) {
    val start = appointment.scheduledStart.atZoneSameInstant(BUSINESS_ZONE)
    val details = buildString {
        append(start.format(FULL_DATE_FORMAT).replaceFirstChar { it.uppercase() })
        append(" a las ${start.format(TIME_FORMAT)}")
        barberName?.let { append(" con $it") }
    }
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(8.dp))
            .border(1.dp, Dorado.copy(alpha = 0.5f), RoundedCornerShape(8.dp))
            .padding(12.dp)
    ) {
        Text("Horario actual", fontSize = 12.sp, color = GrisClaro)
        Text(details, fontSize = 14.sp, fontWeight = FontWeight.Bold)
        Text(
            "Elige otro día y horario solo si quieres cambiarlo.",
            fontSize = 12.sp,
            color = GrisClaro
        )
    }
}

/**
 * Último paso antes de enviar. Al agendar resume la cita; al reagendar compara el horario actual con
 * el nuevo y avisa si cambiaron los servicios o las notas.
 */
@Composable
private fun AppointmentConfirmDialog(
    state: AppointmentUiState,
    onDismiss: () -> Unit,
    onConfirm: () -> Unit
) {
    val original = state.editingAppointment
    val newDate = state.selectedDate?.takeIf { state.selectedTime != null }
    val newTime = state.selectedTime

    if (original == null) {
        ConfirmDialog(
            title = "Confirmar cita",
            text = "Revisa los datos antes de agendar.",
            confirmText = "AGENDAR",
            onDismiss = onDismiss,
            onConfirm = onConfirm
        ) {
            Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
                SummaryRow("Sucursal", state.selectedShop?.name)
                SummaryRow("Servicios", state.selectedServices.joinToString { it.name }.ifEmpty { null })
                SummaryRow("Fecha", newDate?.format(FULL_DATE_FORMAT)?.replaceFirstChar { it.uppercase() })
                SummaryRow("Hora", newTime?.format(TIME_FORMAT))
                SummaryRow("Barbero", state.selectedBarber?.name)
                SummaryRow("Total", state.totalPrice.toCurrency())
            }
        }
        return
    }

    val currentStart = original.scheduledStart.atZoneSameInstant(BUSINESS_ZONE)
    val scheduleChanged = newDate != null && newTime != null
    val servicesChanged = state.selectedServiceIds != original.serviceIds.toSet()
    val notesChanged = state.notes.trim() != original.notes.orEmpty()

    ConfirmDialog(
        title = "Reagendar cita",
        text = if (scheduleChanged) "Tu cita cambiará de horario." else "Se conservará el horario actual.",
        confirmText = "REAGENDAR",
        onDismiss = onDismiss,
        onConfirm = onConfirm
    ) {
        Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
            Text("Antes", fontSize = 12.sp, fontWeight = FontWeight.Bold, color = GrisClaro)
            SummaryRow("Fecha", currentStart.format(FULL_DATE_FORMAT).replaceFirstChar { it.uppercase() })
            SummaryRow("Hora", currentStart.format(TIME_FORMAT))
            SummaryRow("Barbero", state.currentBarber?.name)

            if (scheduleChanged) {
                Spacer(Modifier.height(6.dp))
                Text("Ahora", fontSize = 12.sp, fontWeight = FontWeight.Bold, color = Dorado)
                SummaryRow("Fecha", newDate?.format(FULL_DATE_FORMAT)?.replaceFirstChar { it.uppercase() })
                SummaryRow("Hora", newTime?.format(TIME_FORMAT))
                SummaryRow("Barbero", state.selectedBarber?.name)
            }

            if (servicesChanged) {
                Spacer(Modifier.height(6.dp))
                SummaryRow("Servicios", state.selectedServices.joinToString { it.name }.ifEmpty { null })
                SummaryRow("Total", state.totalPrice.toCurrency())
            }
            if (notesChanged) {
                SummaryRow("Notas", state.notes.trim().ifEmpty { "Sin notas" })
            }
        }
    }
}

@Composable
private fun AppointmentSavedDialog(
    title: String,
    appointment: BookedAppointment,
    shopName: String?,
    barberName: String?,
    onDismiss: () -> Unit
) {
    // El backend responde en UTC: se muestra en la hora de la sucursal.
    val start = appointment.scheduledStart.atZoneSameInstant(BUSINESS_ZONE)
    val date = start.format(FULL_DATE_FORMAT).replaceFirstChar { it.uppercase() }
    val details = buildString {
        append("$date a las ${start.format(TIME_FORMAT)}")
        barberName?.let { append(" con $it") }
        shopName?.let { append(" en $it") }
        append('.')
    }

    AlertDialog(
        onDismissRequest = onDismiss,
        title = { Text(title) },
        text = { Text(details) },
        confirmButton = {
            TextButton(onClick = onDismiss) {
                Text("ACEPTAR", color = Dorado, fontWeight = FontWeight.Bold)
            }
        }
    )
}

private val LOCALE_MX: Locale = Locale.forLanguageTag("es-MX")

internal fun Double.toCurrency(): String = NumberFormat.getCurrencyInstance(LOCALE_MX).format(this)

private val DAY_OF_WEEK_FORMAT: DateTimeFormatter = DateTimeFormatter.ofPattern("EEE", LOCALE_MX)
private val MONTH_FORMAT: DateTimeFormatter = DateTimeFormatter.ofPattern("MMM", LOCALE_MX)
private val FULL_DATE_FORMAT: DateTimeFormatter =
    DateTimeFormatter.ofPattern("EEEE d 'de' MMMM", LOCALE_MX)
private val TIME_FORMAT: DateTimeFormatter = DateTimeFormatter.ofPattern("h:mm a", LOCALE_MX)

@Preview(showBackground = true, heightDp = 1800)
@Composable
fun AppointmentPreview() {
    // Estado local solo para poder interactuar con el diseño en el modo interactivo del preview.
    var state by remember {
        mutableStateOf(
            AppointmentUiState(
                shops = listOf(
                    Shop("1", "Mr. Barber Centro", "Av. Juárez 123, Centro"),
                    Shop("2", "Mr. Barber Norte", "Blvd. Las Torres 456, Col. Norte")
                ),
                services = listOf(
                    OfferedService("1", "Corte de cabello", 40, 180.0),
                    OfferedService("2", "Arreglo de barba", 25, 120.0),
                    OfferedService("3", "Afeitado clásico", 30, 150.0),
                    OfferedService("4", "Lavado y peinado", 20, 90.0)
                ),
                barbers = listOf(
                    Barber("1", "Carlos Méndez"),
                    Barber("2", "Luis Ortega"),
                    Barber("3", "Miguel Ríos"),
                    Barber("4", "Andrés Pérez")
                ),
                availableDates = (0L..13L).map { LocalDate.now().plusDays(it) },
                timesByBarber = listOf("1", "2", "3", "4").associateWith { barberId ->
                    (10..19).flatMap { hour -> listOf(LocalTime.of(hour, 0), LocalTime.of(hour, 30)) }
                        .filterIndexed { i, _ -> (i + barberId.toInt()) % 3 != 0 }
                }
            )
        )
    }

    MrBarberTheme {
        Appointment(
            state = state,
            onBack = {},
            onRetryCatalog = {},
            onShopSelected = { state = state.copy(selectedShopId = it) },
            onServiceToggled = { id ->
                val ids = state.selectedServiceIds
                state = state.copy(selectedServiceIds = if (id in ids) ids - id else ids + id)
            },
            onBarberSelected = { state = state.copy(selectedBarberId = it, selectedTime = null) },
            onDateSelected = { state = state.copy(selectedDate = it, selectedTime = null) },
            onTimeSelected = { state = state.copy(selectedTime = it) },
            onNotesChanged = { state = state.copy(notes = it) },
            onConfirmClick = {}
        )
    }
}
