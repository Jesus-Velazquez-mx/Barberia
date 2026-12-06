package com.mrbarber.cliente.features.appointment.presentation.myappointments

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.PrimaryTabRow
import androidx.compose.material3.Tab
import androidx.compose.material3.Surface
import androidx.compose.material3.SwipeToDismissBox
import androidx.compose.material3.SwipeToDismissBoxValue
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.rememberModalBottomSheetState
import androidx.compose.material3.rememberSwipeToDismissBoxState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.hilt.lifecycle.viewmodel.compose.hiltViewModel
import androidx.lifecycle.compose.LifecycleResumeEffect
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.mrbarber.cliente.features.appointment.domain.model.Appointment
import com.mrbarber.cliente.features.appointment.domain.model.BUSINESS_ZONE
import com.mrbarber.cliente.features.appointment.domain.usecase.CancelAppointmentUseCase
import com.mrbarber.cliente.features.appointment.presentation.AppointmentUnavailableDialog
import com.mrbarber.cliente.features.appointment.presentation.toCurrency
import com.mrbarber.cliente.ui.components.BackButton
import com.mrbarber.cliente.ui.components.ConfirmDialog
import com.mrbarber.cliente.ui.components.FullScreenLoading
import com.mrbarber.cliente.ui.theme.Dorado
import com.mrbarber.cliente.ui.theme.GrisClaro
import com.mrbarber.cliente.ui.theme.GrisOscuro
import com.mrbarber.cliente.ui.theme.MrBarberTheme
import com.mrbarber.cliente.ui.theme.Negro
import com.mrbarber.cliente.ui.theme.Rojo
import kotlinx.coroutines.launch
import java.time.OffsetDateTime
import java.time.format.DateTimeFormatter
import java.util.Locale
import kotlin.math.abs

@Composable
fun MyAppointmentsRoute(
    onBack: () -> Unit,
    onEditClick: (appointmentId: String) -> Unit,
    modifier: Modifier = Modifier,
    viewModel: MyAppointmentsViewModel = hiltViewModel()
) {
    val state by viewModel.uiState.collectAsStateWithLifecycle()

    // Se recarga al entrar y al volver de modificar una cita.
    LifecycleResumeEffect(Unit) {
        viewModel.load()
        onPauseOrDispose { }
    }

    state.appointmentToCancel?.let {
        ConfirmDialog(
            title = "Cancelar cita",
            text = "¿Seguro que quieres cancelar esta cita? El horario quedará libre para otros clientes.",
            confirmText = "Cancelar cita",
            onDismiss = viewModel::onCancelDismiss,
            onConfirm = viewModel::onCancelConfirm,
            isDestructive = true
        ) {
            OutlinedTextField(
                value = state.cancelReason,
                onValueChange = viewModel::onCancelReasonChanged,
                label = { Text("Motivo (opcional)") },
                supportingText = {
                    Text("${state.cancelReason.length}/${CancelAppointmentUseCase.MAX_REASON_LENGTH}", color = GrisClaro)
                },
                maxLines = 3,
                shape = RoundedCornerShape(8.dp),
                modifier = Modifier.fillMaxWidth()
            )
        }
    }

    state.selectedAppointment?.let { appointment ->
        AppointmentDetailSheet(
            appointment = appointment,
            shopName = state.shopNames[appointment.shopId],
            shopAddress = state.shopAddresses[appointment.shopId],
            serviceNames = state.serviceNames,
            onDismiss = viewModel::onDetailDismiss,
            onEditClick = {
                viewModel.onDetailDismiss()
                onEditClick(appointment.id)
            },
            onCancelClick = { viewModel.onCancelClick(appointment) }
        )
    }

    state.unavailableMessage?.let { message ->
        AppointmentUnavailableDialog(message = message, onAccept = viewModel::onUnavailableAccepted)
    }

    MyAppointments(
        state = state,
        onBack = onBack,
        onRetry = viewModel::load,
        onTabSelected = viewModel::onTabSelected,
        onAppointmentClick = viewModel::onAppointmentClick,
        onEditClick = { onEditClick(it.id) },
        onCancelClick = viewModel::onCancelClick,
        modifier = modifier
    )
}

@Composable
fun MyAppointments(
    state: MyAppointmentsUiState,
    onBack: () -> Unit,
    onRetry: () -> Unit,
    onTabSelected: (MyAppointmentsTab) -> Unit,
    onAppointmentClick: (Appointment) -> Unit,
    onEditClick: (Appointment) -> Unit,
    onCancelClick: (Appointment) -> Unit,
    modifier: Modifier = Modifier
) {
    Surface(
        modifier = modifier.fillMaxSize(),
        color = MaterialTheme.colorScheme.background
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(horizontal = 24.dp, vertical = 8.dp)
        ) {
            BackButton(onClick = onBack)

            Spacer(Modifier.height(8.dp))

            Text(
                "MIS CITAS",
                fontSize = 26.sp,
                fontWeight = FontWeight.Bold,
                textAlign = TextAlign.Center,
                modifier = Modifier.fillMaxWidth()
            )

            Spacer(Modifier.height(16.dp))

            PrimaryTabRow(
                selectedTabIndex = state.selectedTab.ordinal,
                containerColor = MaterialTheme.colorScheme.background,
                contentColor = Dorado
            ) {
                MyAppointmentsTab.entries.forEach { tab ->
                    Tab(
                        selected = state.selectedTab == tab,
                        onClick = { onTabSelected(tab) },
                        selectedContentColor = Dorado,
                        unselectedContentColor = GrisClaro,
                        text = {
                            Text(
                                when (tab) {
                                    MyAppointmentsTab.UPCOMING -> "PRÓXIMAS"
                                    MyAppointmentsTab.HISTORY -> "HISTORIAL"
                                },
                                fontWeight = FontWeight.Bold
                            )
                        }
                    )
                }
            }

            Spacer(Modifier.height(16.dp))

            when (state.selectedTab) {
                MyAppointmentsTab.UPCOMING ->
                    UpcomingAppointments(state, onRetry, onAppointmentClick, onEditClick, onCancelClick)
                MyAppointmentsTab.HISTORY -> AppointmentHistory(state, onRetry, onAppointmentClick)
            }
        }
    }
}

@Composable
private fun UpcomingAppointments(
    state: MyAppointmentsUiState,
    onRetry: () -> Unit,
    onAppointmentClick: (Appointment) -> Unit,
    onEditClick: (Appointment) -> Unit,
    onCancelClick: (Appointment) -> Unit
) {
    state.error?.let {
        Text(text = it, color = MaterialTheme.colorScheme.error, fontSize = 13.sp)
        Spacer(Modifier.height(12.dp))
    }

    when {
        // Solo pantalla completa en la primera carga; al recargar se mantiene la lista.
        state.isLoading && state.appointments.isEmpty() -> FullScreenLoading()

        state.appointments.isEmpty() && state.error != null -> RetryButton(onRetry)

        state.appointments.isEmpty() -> EmptyAppointments(
            title = "No tienes citas próximas",
            subtitle = "Cuando agendes una cita aparecerá aquí."
        )

        else ->
            LazyColumn(
                verticalArrangement = Arrangement.spacedBy(16.dp),
                modifier = Modifier.fillMaxSize()
            ) {
                items(state.appointments, key = { it.id }) { appointment ->
                    val isCancelling = appointment.id == state.cancellingId
                    SwipeableAppointment(
                        // Mismas reglas que los botones: sin acciones si ya no se puede modificar.
                        enabled = appointment.canModify && !isCancelling,
                        onSwipeRight = { onCancelClick(appointment) },
                        onSwipeLeft = { onEditClick(appointment) }
                    ) {
                        AppointmentCard(
                            appointment = appointment,
                            shopName = state.shopNames[appointment.shopId],
                            serviceNames = appointment.serviceIds.mapNotNull { state.serviceNames[it] },
                            onClick = { onAppointmentClick(appointment) }
                        ) {
                            UpcomingActions(
                                appointment = appointment,
                                isCancelling = isCancelling,
                                onEditClick = { onEditClick(appointment) },
                                onCancelClick = { onCancelClick(appointment) }
                            )
                        }
                    }
                }
                item { Spacer(Modifier.height(16.dp)) }
            }
    }
}

/**
 * Deslizar a la derecha equivale a CANCELAR y a la izquierda a REAGENDAR. La tarjeta no se descarta:
 * vuelve a su lugar y la acción sigue su flujo normal (diálogo de confirmación o pantalla de reagendar).
 */
@Composable
private fun SwipeableAppointment(
    enabled: Boolean,
    onSwipeRight: () -> Unit,
    onSwipeLeft: () -> Unit,
    content: @Composable () -> Unit
) {
    val swipeState = rememberSwipeToDismissBoxState()
    val scope = rememberCoroutineScope()

    SwipeToDismissBox(
        state = swipeState,
        gesturesEnabled = enabled,
        onDismiss = { direction ->
            when (direction) {
                SwipeToDismissBoxValue.StartToEnd -> onSwipeRight()
                SwipeToDismissBoxValue.EndToStart -> onSwipeLeft()
                SwipeToDismissBoxValue.Settled -> Unit
            }
            scope.launch { swipeState.reset() }
        },
        backgroundContent = {
            val direction = swipeState.dismissDirection
            val (color, label, alignment) = when (direction) {
                SwipeToDismissBoxValue.StartToEnd -> Triple(Rojo, "CANCELAR", Alignment.CenterStart)
                SwipeToDismissBoxValue.EndToStart -> Triple(Dorado, "REAGENDAR", Alignment.CenterEnd)
                SwipeToDismissBoxValue.Settled -> Triple(Color.Transparent, "", Alignment.Center)
            }
            // El desplazamiento se lee al dibujar, así que la estela se actualiza sin recomponer en cada cuadro.
            val offset = { runCatching { swipeState.requireOffset() }.getOrDefault(0f) }
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .clip(RoundedCornerShape(16.dp))
                    .drawBehind { drawSwipeTrail(color, offset(), size) }
                    .padding(horizontal = 24.dp),
                contentAlignment = alignment
            ) {
                Text(
                    label,
                    fontWeight = FontWeight.Bold,
                    color = Color.White,
                    // El texto aparece conforme avanza el gesto.
                    modifier = Modifier.graphicsLayer {
                        alpha = (abs(offset()) / (size.width * 0.4f + 1f)).coerceIn(0f, 1f)
                    }
                )
            }
        }
    ) {
        content()
    }
}

/**
 * Estela del gesto: cubre solo lo que la tarjeta ya recorrió, tenue en el borde donde empezó y más
 * intensa justo detrás de la tarjeta. Se intensifica conforme el gesto se acerca al umbral.
 */
private fun DrawScope.drawSwipeTrail(
    color: Color,
    offset: Float,
    size: Size
) {
    if (offset == 0f || color == Color.Transparent) return
    val travelled = abs(offset).coerceAtMost(size.width)
    val progress = (travelled / size.width).coerceIn(0f, 1f)
    val head = color.copy(alpha = (0.45f + progress).coerceAtMost(1f))
    val tail = color.copy(alpha = 0.05f)
    if (offset > 0f) {
        drawRect(
            brush = Brush.horizontalGradient(listOf(tail, head), startX = 0f, endX = travelled),
            topLeft = Offset.Zero,
            size = Size(travelled, size.height)
        )
    } else {
        val start = size.width - travelled
        drawRect(
            brush = Brush.horizontalGradient(listOf(head, tail), startX = start, endX = size.width),
            topLeft = Offset(start, 0f),
            size = Size(travelled, size.height)
        )
    }
}

@Composable
private fun AppointmentHistory(
    state: MyAppointmentsUiState,
    onRetry: () -> Unit,
    onAppointmentClick: (Appointment) -> Unit
) {
    state.historyError?.let {
        Text(text = it, color = MaterialTheme.colorScheme.error, fontSize = 13.sp)
        Spacer(Modifier.height(12.dp))
    }

    when {
        state.isHistoryLoading && state.history.isEmpty() -> FullScreenLoading()

        state.history.isEmpty() && state.historyError != null -> RetryButton(onRetry)

        state.history.isEmpty() -> EmptyAppointments(
            title = "Aún no tienes historial",
            subtitle = "Aquí verás tus citas pasadas y las que hayas cancelado."
        )

        else ->
            LazyColumn(
                verticalArrangement = Arrangement.spacedBy(16.dp),
                modifier = Modifier.fillMaxSize()
            ) {
                items(state.history, key = { it.id }) { appointment ->
                    AppointmentCard(
                        appointment = appointment,
                        shopName = state.shopNames[appointment.shopId],
                        serviceNames = appointment.serviceIds.mapNotNull { state.serviceNames[it] },
                        showYear = true,
                        onClick = { onAppointmentClick(appointment) }
                    )
                }
                item { Spacer(Modifier.height(16.dp)) }
            }
    }
}

@Composable
private fun RetryButton(onRetry: () -> Unit) {
    Box(Modifier.fillMaxWidth(), contentAlignment = Alignment.Center) {
        TextButton(onClick = onRetry) {
            Text("REINTENTAR", color = Dorado, fontWeight = FontWeight.Bold)
        }
    }
}

@Composable
private fun AppointmentCard(
    appointment: Appointment,
    shopName: String?,
    serviceNames: List<String>,
    showYear: Boolean = false,
    onClick: () -> Unit,
    actions: @Composable () -> Unit = {}
) {
    // El backend responde en UTC: se muestra en la hora de la sucursal.
    val start = appointment.scheduledStart.atZoneSameInstant(BUSINESS_ZONE)
    val end = appointment.scheduledEnd.atZoneSameInstant(BUSINESS_ZONE)

    Card(
        onClick = onClick,
        modifier = Modifier.fillMaxWidth(),
        shape = RoundedCornerShape(16.dp),
        colors = CardDefaults.cardColors(containerColor = GrisOscuro),
        elevation = CardDefaults.cardElevation(defaultElevation = 4.dp)
    ) {
        Column(
            modifier = Modifier.padding(20.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Text(
                    start.format(if (showYear) FULL_DATE_WITH_YEAR_FORMAT else FULL_DATE_FORMAT)
                        .replaceFirstChar { it.uppercase() },
                    fontSize = 16.sp,
                    fontWeight = FontWeight.Bold,
                    color = Dorado,
                    modifier = Modifier.weight(1f)
                )
                StatusBadge(appointment.status)
            }
            Text(
                "${start.format(TIME_FORMAT)} – ${end.format(TIME_FORMAT)}",
                fontSize = 15.sp,
                fontWeight = FontWeight.Bold
            )
            shopName?.let { Text(it, fontSize = 14.sp, color = GrisClaro) }
            if (serviceNames.isNotEmpty()) {
                Text(serviceNames.joinToString(), fontSize = 14.sp)
            }
            appointment.notes?.let { Text("Notas: $it", fontSize = 13.sp, color = GrisClaro) }

            actions()
        }
    }
}

@Composable
private fun UpcomingActions(
    appointment: Appointment,
    isCancelling: Boolean,
    onEditClick: () -> Unit,
    onCancelClick: () -> Unit
) {
    Spacer(Modifier.height(4.dp))

    if (appointment.canModify) {
        Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
            OutlinedButton(
                onClick = onEditClick,
                enabled = !isCancelling,
                shape = RoundedCornerShape(8.dp),
                colors = ButtonDefaults.outlinedButtonColors(contentColor = Dorado),
                modifier = Modifier.weight(1f)
            ) {
                Text("REAGENDAR", fontWeight = FontWeight.Bold)
            }
            Button(
                onClick = onCancelClick,
                enabled = !isCancelling,
                shape = RoundedCornerShape(8.dp),
                colors = ButtonDefaults.buttonColors(containerColor = Rojo, contentColor = Color.White),
                modifier = Modifier.weight(1f)
            ) {
                if (isCancelling) {
                    CircularProgressIndicator(
                        modifier = Modifier.size(18.dp),
                        strokeWidth = 2.dp,
                        color = Color.White
                    )
                } else {
                    Text("CANCELAR", fontWeight = FontWeight.Bold)
                }
            }
        }
    } else if (appointment.hasStarted) {
        Text("Tu cita ya comenzó.", fontSize = 12.sp, color = GrisClaro)
    } else {
        Text(
            "Faltan menos de ${Appointment.MIN_HOURS_BEFORE} horas: ya no se puede reagendar " +
                "ni cancelar desde la app. Comunícate con la sucursal.",
            fontSize = 12.sp,
            color = GrisClaro
        )
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun AppointmentDetailSheet(
    appointment: Appointment,
    shopName: String?,
    shopAddress: String?,
    serviceNames: Map<String, String>,
    onDismiss: () -> Unit,
    onEditClick: () -> Unit,
    onCancelClick: () -> Unit
) {
    ModalBottomSheet(
        onDismissRequest = onDismiss,
        sheetState = rememberModalBottomSheetState(skipPartiallyExpanded = true),
        containerColor = GrisOscuro
    ) {
        AppointmentDetail(
            appointment = appointment,
            shopName = shopName,
            shopAddress = shopAddress,
            serviceNames = serviceNames,
            onEditClick = onEditClick,
            onCancelClick = onCancelClick
        )
    }
}

@Composable
private fun AppointmentDetail(
    appointment: Appointment,
    shopName: String?,
    shopAddress: String?,
    serviceNames: Map<String, String>,
    onEditClick: () -> Unit,
    onCancelClick: () -> Unit
) {
    val start = appointment.scheduledStart.atZoneSameInstant(BUSINESS_ZONE)
    val end = appointment.scheduledEnd.atZoneSameInstant(BUSINESS_ZONE)

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .verticalScroll(rememberScrollState())
            .padding(start = 24.dp, end = 24.dp, bottom = 32.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Text(
                "DETALLE DE LA CITA",
                fontSize = 20.sp,
                fontWeight = FontWeight.Bold,
                modifier = Modifier.weight(1f)
            )
            StatusBadge(appointment.status)
        }

        DetailSection("Fecha y hora") {
            Text(
                start.format(FULL_DATE_WITH_YEAR_FORMAT).replaceFirstChar { it.uppercase() },
                fontSize = 15.sp,
                fontWeight = FontWeight.Bold,
                color = Dorado
            )
            Text("${start.format(TIME_FORMAT)} – ${end.format(TIME_FORMAT)}", fontSize = 15.sp)
        }

        if (shopName != null || shopAddress != null) {
            DetailSection("Sucursal") {
                shopName?.let { Text(it, fontSize = 15.sp, fontWeight = FontWeight.Bold) }
                shopAddress?.let { Text(it, fontSize = 14.sp, color = GrisClaro) }
            }
        }

        appointment.barberName?.let { barber ->
            DetailSection("Barbero") { Text(barber, fontSize = 15.sp) }
        }

        DetailSection("Servicios") {
            if (appointment.bookedServices.isNotEmpty()) {
                appointment.bookedServices.forEach { service ->
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Column(Modifier.weight(1f)) {
                            Text(serviceNames[service.serviceId] ?: "Servicio", fontSize = 15.sp)
                            Text("${service.durationMinutes} min", fontSize = 12.sp, color = GrisClaro)
                        }
                        Text(service.price.toCurrency(), fontSize = 15.sp)
                    }
                }
            } else {
                // Sin precios en la respuesta: se muestran solo los nombres conocidos.
                Text(appointment.serviceIds.mapNotNull { serviceNames[it] }.joinToString(), fontSize = 15.sp)
            }

            appointment.rewardDiscount?.let { discount ->
                Row {
                    Text("Descuento por recompensa", fontSize = 14.sp, color = Dorado, modifier = Modifier.weight(1f))
                    Text("−${discount.toCurrency()}", fontSize = 14.sp, color = Dorado)
                }
            }

            appointment.amountDue?.let { total ->
                HorizontalDivider(color = GrisClaro.copy(alpha = 0.3f))
                Row {
                    Text("Total", fontSize = 16.sp, fontWeight = FontWeight.Bold, modifier = Modifier.weight(1f))
                    Text(total.toCurrency(), fontSize = 16.sp, fontWeight = FontWeight.Bold, color = Dorado)
                }
            }
        }

        appointment.notes?.let { notes ->
            DetailSection("Notas") { Text(notes, fontSize = 14.sp) }
        }

        if (appointment.status == "cancelled") {
            appointment.cancellationReason?.takeIf { it.isNotBlank() }?.let { reason ->
                DetailSection("Motivo de cancelación") { Text(reason, fontSize = 14.sp) }
            }
        }

        // Las acciones solo aplican a citas activas; en el historial el detalle es de solo lectura.
        if (appointment.status in Appointment.ACTIVE_STATUSES && appointment.scheduledEnd.isAfter(OffsetDateTime.now())) {
            UpcomingActions(
                appointment = appointment,
                isCancelling = false,
                onEditClick = onEditClick,
                onCancelClick = onCancelClick
            )
        }
    }
}

@Composable
private fun DetailSection(title: String, content: @Composable () -> Unit) {
    Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
        Text(title.uppercase(), fontSize = 12.sp, fontWeight = FontWeight.Bold, color = GrisClaro)
        content()
    }
}

@Composable
private fun StatusBadge(status: String) {
    val (label, color) = when (status) {
        "scheduled" -> "Agendada" to Dorado
        "rescheduled" -> "Reagendada" to Color(0xFF64B5F6)
        "checked_in" -> "En atención" to Color(0xFF81C784)
        "completed" -> "Completada" to Color(0xFF81C784)
        "cancelled" -> "Cancelada" to Rojo
        "no_show" -> "No asistió" to GrisClaro
        else -> status to GrisClaro
    }
    Text(
        label,
        fontSize = 12.sp,
        fontWeight = FontWeight.Bold,
        color = Negro,
        modifier = Modifier
            .background(color, RoundedCornerShape(50))
            .padding(horizontal = 10.dp, vertical = 2.dp)
    )
}

@Composable
private fun EmptyAppointments(title: String, subtitle: String) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .padding(vertical = 48.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Text(title, fontSize = 16.sp, fontWeight = FontWeight.Bold)
        Spacer(Modifier.height(8.dp))
        Text(
            subtitle,
            fontSize = 14.sp,
            color = GrisClaro,
            textAlign = TextAlign.Center
        )
    }
}

private val LOCALE_MX: Locale = Locale.forLanguageTag("es-MX")
private val FULL_DATE_FORMAT: DateTimeFormatter =
    DateTimeFormatter.ofPattern("EEEE d 'de' MMMM", LOCALE_MX)
private val FULL_DATE_WITH_YEAR_FORMAT: DateTimeFormatter =
    DateTimeFormatter.ofPattern("EEEE d 'de' MMMM 'de' yyyy", LOCALE_MX)
private val TIME_FORMAT: DateTimeFormatter = DateTimeFormatter.ofPattern("h:mm a", LOCALE_MX)

@Preview(showBackground = true)
@Composable
fun MyAppointmentsPreview() {
    val tomorrow = OffsetDateTime.now(BUSINESS_ZONE).plusDays(1).withHour(11).withMinute(0)
    MrBarberTheme {
        MyAppointments(
            state = MyAppointmentsUiState(
                appointments = listOf(
                    Appointment(
                        id = "1", shopId = "s1", barberId = "b1", serviceIds = listOf("1", "2"),
                        status = "scheduled", scheduledStart = tomorrow,
                        scheduledEnd = tomorrow.plusMinutes(65), notes = null
                    ),
                    Appointment(
                        id = "2", shopId = "s1", barberId = "b2", serviceIds = listOf("1"),
                        status = "rescheduled", scheduledStart = OffsetDateTime.now().plusHours(3),
                        scheduledEnd = OffsetDateTime.now().plusHours(4), notes = "Degradado bajo"
                    )
                ),
                shopNames = mapOf("s1" to "Mr. Barber Centro"),
                serviceNames = mapOf("1" to "Corte de cabello", "2" to "Arreglo de barba")
            ),
            onBack = {},
            onRetry = {},
            onTabSelected = {},
            onAppointmentClick = {},
            onEditClick = {},
            onCancelClick = {}
        )
    }
}
