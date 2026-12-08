package com.mrbarber.cliente.ui.components

import androidx.annotation.DrawableRes
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.selected
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.mrbarber.cliente.R
import com.mrbarber.cliente.ui.theme.Dorado
import com.mrbarber.cliente.ui.theme.GrisClaro
import com.mrbarber.cliente.ui.theme.GrisOscuro
import com.mrbarber.cliente.ui.theme.MrBarberTheme
import com.mrbarber.cliente.ui.theme.Negro

private val BarHeight = 68.dp
private val FabSize = 62.dp

/** Cuánto sobresale el botón central por encima de la barra. */
private val FabOverhang = 22.dp

/** Accesos de la barra inferior; [None] cuando la pantalla actual no es ninguno de ellos (por ejemplo, Home). */
enum class BottomBarTab { None, MyAppointments, Recommendation, Telegram, Profile }

/**
 * Barra de navegación inferior: cuatro accesos y, en medio, un botón circular
 * dorado que sobresale de la barra para agendar una cita.
 */
@Composable
fun AppBottomBar(
    selectedTab: BottomBarTab,
    onMyAppointmentsClick: () -> Unit,
    onRecommendationClick: () -> Unit,
    onBookAppointmentClick: () -> Unit,
    onTelegramClick: () -> Unit,
    onProfileClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    Box(
        modifier = modifier
            .fillMaxWidth()
            .height(BarHeight + FabOverhang)
    ) {
        Row(
            modifier = Modifier
                .align(Alignment.BottomCenter)
                .fillMaxWidth()
                .height(BarHeight)
                .clip(RoundedCornerShape(topStart = 24.dp, topEnd = 24.dp))
                .background(GrisOscuro)
                .padding(horizontal = 8.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            BottomBarItem(
                icon = R.drawable.ic_event_list,
                label = "Mis citas",
                selected = selectedTab == BottomBarTab.MyAppointments,
                onClick = onMyAppointmentsClick,
                modifier = Modifier.weight(1f)
            )
            BottomBarItem(
                icon = R.drawable.ic_content_cut,
                label = "Recomienda",
                selected = selectedTab == BottomBarTab.Recommendation,
                onClick = onRecommendationClick,
                modifier = Modifier.weight(1f)
            )
            // Hueco para el botón central.
            Spacer(Modifier.weight(1f))
            BottomBarItem(
                icon = R.drawable.ic_notifications,
                label = "Telegram",
                selected = selectedTab == BottomBarTab.Telegram,
                onClick = onTelegramClick,
                modifier = Modifier.weight(1f)
            )
            BottomBarItem(
                icon = R.drawable.ic_person,
                label = "Mi perfil",
                selected = selectedTab == BottomBarTab.Profile,
                onClick = onProfileClick,
                modifier = Modifier.weight(1f)
            )
        }

        // Botón "+": el borde del color del fondo simula un recorte en la barra.
        Box(
            modifier = Modifier
                .align(Alignment.TopCenter)
                .size(FabSize)
                .clip(CircleShape)
                .background(Dorado)
                .border(4.dp, MaterialTheme.colorScheme.background, CircleShape)
                .clickable(role = Role.Button, onClickLabel = "Agendar cita", onClick = onBookAppointmentClick),
            contentAlignment = Alignment.Center
        ) {
            Icon(
                painter = painterResource(R.drawable.ic_add),
                contentDescription = "Agendar cita",
                tint = Negro,
                modifier = Modifier.size(30.dp)
            )
        }
    }
}

@Composable
private fun BottomBarItem(
    @DrawableRes icon: Int,
    label: String,
    selected: Boolean,
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    Column(
        modifier = modifier
            .fillMaxHeight()
            .padding(vertical = 6.dp)
            .clip(RoundedCornerShape(14.dp))
            .clickable(role = Role.Tab, onClick = onClick)
            .semantics { this.selected = selected },
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Center
    ) {
        Icon(
            painter = painterResource(icon),
            contentDescription = null,
            tint = Dorado,
            modifier = Modifier.size(24.dp)
        )
        Spacer(Modifier.height(4.dp))
        Text(
            text = label,
            fontSize = 11.sp,
            fontWeight = if (selected) FontWeight.Bold else FontWeight.Medium,
            color = if (selected) Dorado else GrisClaro,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis
        )
    }
}

@Preview(showBackground = true, backgroundColor = 0xFF121212)
@Composable
private fun AppBottomBarPreview() {
    MrBarberTheme {
        AppBottomBar(
            selectedTab = BottomBarTab.MyAppointments,
            onMyAppointmentsClick = {},
            onRecommendationClick = {},
            onBookAppointmentClick = {},
            onTelegramClick = {},
            onProfileClick = {}
        )
    }
}
