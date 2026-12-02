package com.mrbarber.cliente.features.loyalty.presentation

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.mrbarber.cliente.R
import com.mrbarber.cliente.features.loyalty.domain.model.LoyaltyStatus
import com.mrbarber.cliente.ui.components.LoadingButton
import com.mrbarber.cliente.ui.components.SectionCard
import com.mrbarber.cliente.ui.theme.Dorado
import com.mrbarber.cliente.ui.theme.GrisClaro
import com.mrbarber.cliente.ui.theme.MrBarberTheme
import com.mrbarber.cliente.ui.theme.Negro

/** Estado de la tarjeta de fidelidad en Home. */
sealed interface LoyaltyCardState {
    data object Loading : LoyaltyCardState
    data class Error(val message: String) : LoyaltyCardState
    data class Loaded(val status: LoyaltyStatus) : LoyaltyCardState
}

@Composable
fun LoyaltyCard(
    state: LoyaltyCardState,
    onBookAppointmentClick: () -> Unit,
    onRetry: () -> Unit,
    modifier: Modifier = Modifier
) {
    SectionCard(title = "Tarjeta de fidelidad", modifier = modifier) {
        when (state) {
            LoyaltyCardState.Loading -> Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(40.dp),
                contentAlignment = Alignment.Center
            ) {
                CircularProgressIndicator(color = Dorado, modifier = Modifier.size(24.dp), strokeWidth = 2.dp)
            }

            is LoyaltyCardState.Error -> Column(
                modifier = Modifier.fillMaxWidth(),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                LoyaltyMessage(state.message)
                TextButton(onClick = onRetry) {
                    Text("Reintentar", color = Dorado, fontWeight = FontWeight.Bold)
                }
            }

            is LoyaltyCardState.Loaded -> LoyaltyContent(state.status, onBookAppointmentClick)
        }
    }
}

@Composable
private fun LoyaltyContent(status: LoyaltyStatus, onBookAppointmentClick: () -> Unit) {
    Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
        LoyaltyCoins(filled = status.filledStars, total = status.threshold)

        when {
            status.rewardAppliesOnNextBooking -> {
                Text(
                    text = "¡Tienes un servicio gratis en tu próxima cita!",
                    fontSize = 15.sp,
                    fontWeight = FontWeight.Bold,
                    textAlign = TextAlign.Center,
                    modifier = Modifier.fillMaxWidth()
                )
                LoadingButton(text = "AGENDAR CITA", onClick = onBookAppointmentClick)
            }

            // Ya alcanzó la meta pero el servicio gratis ya está asignado a una cita agendada.
            status.rewardAvailable -> LoyaltyMessage("Tu servicio gratis ya está aplicado en tu cita agendada")

            status.appointmentsUntilReward == 1 -> LoyaltyMessage("Te falta 1 cita para tu servicio gratis")

            else -> LoyaltyMessage("Te faltan ${status.appointmentsUntilReward} citas para tu servicio gratis")
        }
    }
}

@Composable
private fun LoyaltyMessage(text: String) {
    Text(
        text = text,
        fontSize = 13.sp,
        color = GrisClaro,
        textAlign = TextAlign.Center,
        modifier = Modifier.fillMaxWidth()
    )
}

@Composable
private fun LoyaltyCoins(filled: Int, total: Int) {
    Row(
        horizontalArrangement = Arrangement.SpaceEvenly,
        modifier = Modifier
            .fillMaxWidth()
            .semantics(mergeDescendants = true) {
                contentDescription = "$filled de $total estrellas"
            }
    ) {
        repeat(total) { index -> LoyaltyCoin(isFilled = index < filled) }
    }
}

/** Una "monedita": la estrella dentro de un círculo, dorada cuando ya se ganó. */
@Composable
private fun LoyaltyCoin(isFilled: Boolean) {
    Box(
        modifier = Modifier
            .size(38.dp)
            .then(
                if (isFilled) {
                    Modifier.background(Dorado, CircleShape)
                } else {
                    Modifier.border(1.5.dp, GrisClaro, CircleShape)
                }
            ),
        contentAlignment = Alignment.Center
    ) {
        Icon(
            painter = painterResource(if (isFilled) R.drawable.ic_star_filled else R.drawable.ic_star_outline),
            contentDescription = null,
            tint = if (isFilled) Negro else GrisClaro,
            modifier = Modifier.size(20.dp)
        )
    }
}

private fun previewStatus(count: Int) = LoyaltyStatus(
    completedServicesCount = count,
    threshold = 6,
    appointmentsUntilReward = (6 - count).coerceAtLeast(0),
    rewardAvailable = count >= 6,
    hasOpenRewardAppointment = false,
    rewardAppliesOnNextBooking = count >= 6
)

@Preview(showBackground = true, backgroundColor = 0xFF121212)
@Composable
private fun LoyaltyCardProgressPreview() {
    MrBarberTheme {
        LoyaltyCard(LoyaltyCardState.Loaded(previewStatus(2)), onBookAppointmentClick = {}, onRetry = {})
    }
}

@Preview(showBackground = true, backgroundColor = 0xFF121212)
@Composable
private fun LoyaltyCardRewardPreview() {
    MrBarberTheme {
        LoyaltyCard(LoyaltyCardState.Loaded(previewStatus(6)), onBookAppointmentClick = {}, onRetry = {})
    }
}
