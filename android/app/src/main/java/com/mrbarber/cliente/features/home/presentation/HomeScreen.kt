package com.mrbarber.cliente.features.home.presentation

import androidx.annotation.DrawableRes
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.hilt.lifecycle.viewmodel.compose.hiltViewModel
import androidx.lifecycle.compose.LifecycleResumeEffect
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.mrbarber.cliente.R
import com.mrbarber.cliente.features.loyalty.domain.model.LoyaltyStatus
import com.mrbarber.cliente.features.loyalty.presentation.LoyaltyCard
import com.mrbarber.cliente.features.loyalty.presentation.LoyaltyCardState
import com.mrbarber.cliente.ui.components.FullScreenLoading
import com.mrbarber.cliente.ui.components.InitialsAvatar
import com.mrbarber.cliente.ui.components.LoadingButton
import com.mrbarber.cliente.ui.theme.Dorado
import com.mrbarber.cliente.ui.theme.GrisClaro
import com.mrbarber.cliente.ui.theme.GrisOscuro
import com.mrbarber.cliente.ui.theme.MrBarberTheme

@Composable
fun HomeRoute(
    onBookAppointmentClick: () -> Unit,
    onMyAppointmentsClick: () -> Unit,
    onRemindersClick: () -> Unit,
    onRecommendationClick: () -> Unit,
    onProfileClick: () -> Unit,
    onLoggedOut: () -> Unit,
    modifier: Modifier = Modifier,
    viewModel: HomeViewModel = hiltViewModel()
) {
    val state by viewModel.uiState.collectAsStateWithLifecycle()

    LaunchedEffect(state.isLoggedOut) {
        if (state.isLoggedOut) onLoggedOut()
    }

    // Se actualiza la tarjeta de fidelidad al volver a Home (por ejemplo, después de agendar).
    LifecycleResumeEffect(Unit) {
        viewModel.onScreenResumed()
        onPauseOrDispose { }
    }

    Home(
        state = state,
        onBookAppointmentClick = onBookAppointmentClick,
        onMyAppointmentsClick = onMyAppointmentsClick,
        onRemindersClick = onRemindersClick,
        onRecommendationClick = onRecommendationClick,
        onProfileClick = onProfileClick,
        onRetryLoyalty = viewModel::onRetryLoyalty,
        modifier = modifier
    )
}

@Composable
fun Home(
    state: HomeUiState,
    onBookAppointmentClick: () -> Unit,
    onMyAppointmentsClick: () -> Unit,
    onRemindersClick: () -> Unit,
    onRecommendationClick: () -> Unit,
    onProfileClick: () -> Unit,
    onRetryLoyalty: () -> Unit,
    modifier: Modifier = Modifier
) {
    Surface(
        modifier = modifier.fillMaxSize(),
        color = MaterialTheme.colorScheme.background
    ) {
        if (state.isLoading) {
            FullScreenLoading()
            return@Surface
        }

        Column(
            modifier = Modifier
                .fillMaxSize()
                .verticalScroll(rememberScrollState())
                .padding(horizontal = 24.dp, vertical = 28.dp)
        ) {
            HomeHeader(userName = state.userName, onProfileClick = onProfileClick)

            Spacer(Modifier.height(28.dp))

            LoyaltyCard(
                state = state.loyalty,
                onBookAppointmentClick = onBookAppointmentClick,
                onRetry = onRetryLoyalty
            )

            Spacer(Modifier.height(20.dp))

            LoadingButton(
                text = "AGENDAR CITA",
                onClick = onBookAppointmentClick,
                modifier = Modifier.height(52.dp)
            )

            Spacer(Modifier.height(28.dp))

            Text(
                text = "ACCESOS",
                fontSize = 12.sp,
                fontWeight = FontWeight.Bold,
                letterSpacing = 1.5.sp,
                color = GrisClaro
            )

            Spacer(Modifier.height(12.dp))

            Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                HomeShortcut(
                    icon = R.drawable.ic_event_list,
                    label = "Mis citas",
                    onClick = onMyAppointmentsClick
                )
                HomeShortcut(
                    icon = R.drawable.ic_content_cut,
                    label = "Recomienda mi corte",
                    onClick = onRecommendationClick
                )
                HomeShortcut(
                    icon = R.drawable.ic_notifications,
                    label = "Recordatorios",
                    onClick = onRemindersClick
                )
                HomeShortcut(
                    icon = R.drawable.ic_person,
                    label = "Mi perfil",
                    onClick = onProfileClick
                )
            }
        }
    }
}

@Composable
private fun HomeHeader(userName: String, onProfileClick: () -> Unit) {
    Row(verticalAlignment = Alignment.CenterVertically) {
        Image(
            painter = painterResource(id = R.drawable.mrbarber_logo),
            contentDescription = "Logo de Mr Barber",
            modifier = Modifier.size(44.dp)
        )
        Spacer(Modifier.width(14.dp))
        Column(modifier = Modifier.weight(1f)) {
            Text("Bienvenido", fontSize = 13.sp, color = GrisClaro)
            Text(
                text = userName.substringBefore(' '),
                fontSize = 22.sp,
                fontWeight = FontWeight.Bold,
                color = Dorado,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis
            )
        }
        InitialsAvatar(
            name = userName,
            size = 44.dp,
            fontSize = 16.sp,
            modifier = Modifier
                .clip(CircleShape)
                .clickable(role = Role.Button, onClickLabel = "Mi perfil", onClick = onProfileClick)
        )
    }
}

/** Acceso rápido: fila de ancho completo con ícono dorado y etiqueta. */
@Composable
private fun HomeShortcut(
    @DrawableRes icon: Int,
    label: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    Row(
        modifier = modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(16.dp))
            .background(GrisOscuro)
            .clickable(role = Role.Button, onClick = onClick)
            .padding(horizontal = 20.dp, vertical = 18.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Icon(
            painter = painterResource(icon),
            contentDescription = null,
            tint = Dorado,
            modifier = Modifier.size(24.dp)
        )
        Spacer(Modifier.width(16.dp))
        Text(
            text = label,
            fontSize = 15.sp,
            fontWeight = FontWeight.Bold
        )
    }
}

@Preview(showBackground = true, backgroundColor = 0xFF121212)
@Composable
fun HomePreview() {
    MrBarberTheme {
        Home(
            state = HomeUiState(
                isLoading = false,
                userName = "Asuka Langley Soryu",
                loyalty = LoyaltyCardState.Loaded(
                    LoyaltyStatus(
                        completedServicesCount = 2,
                        threshold = 6,
                        appointmentsUntilReward = 4,
                        rewardAvailable = false,
                        hasOpenRewardAppointment = false,
                        rewardAppliesOnNextBooking = false
                    )
                )
            ),
            onBookAppointmentClick = {},
            onMyAppointmentsClick = {},
            onRemindersClick = {},
            onRecommendationClick = {},
            onProfileClick = {},
            onRetryLoyalty = {}
        )
    }
}
