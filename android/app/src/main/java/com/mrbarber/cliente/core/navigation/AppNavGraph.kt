package com.mrbarber.cliente.core.navigation

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.hilt.lifecycle.viewmodel.compose.hiltViewModel
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.navigation.NavDestination
import androidx.navigation.NavDestination.Companion.hasRoute
import androidx.navigation.NavHostController
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import com.mrbarber.cliente.features.home.presentation.HomeRoute
import com.mrbarber.cliente.features.login.presentation.LoginRoute
import com.mrbarber.cliente.features.notifications.presentation.TelegramNotificationsRoute
import com.mrbarber.cliente.features.profile.presentation.ProfileRoute
import com.mrbarber.cliente.features.register.presentation.RegisterRoute
import com.mrbarber.cliente.features.appointment.presentation.AppointmentRoute
import com.mrbarber.cliente.features.appointment.presentation.myappointments.MyAppointmentsRoute
import com.mrbarber.cliente.features.recommendation.presentation.RecommendationRoute
import com.mrbarber.cliente.ui.components.AppBottomBar
import com.mrbarber.cliente.ui.components.BottomBarTab


@Composable
fun AppNavGraph(
    modifier: Modifier = Modifier,
    startViewModel: StartViewModel = hiltViewModel()
) {
    val startDestination by startViewModel.startDestination.collectAsStateWithLifecycle()

    // Todavía se está leyendo la sesión guardada: solo el fondo, sin parpadeo del login.
    val start = startDestination ?: run {
        Box(modifier.fillMaxSize().background(MaterialTheme.colorScheme.background))
        return
    }

    val navController = rememberNavController()
    val currentDestination = navController.currentBackStackEntryAsState().value?.destination

    Column(modifier.fillMaxSize().background(MaterialTheme.colorScheme.background)) {
        NavHost(
            navController = navController,
            startDestination = start,
            modifier = Modifier.weight(1f)
        ) {
            composable<LoginDestination> {
                LoginRoute(
                    onLoginSuccess = {
                        navController.navigate(HomeDestination) {
                            popUpTo<LoginDestination> { inclusive = true }
                        }
                    },
                    onRegisterClick = { navController.navigate(RegisterDestination) }
                )
            }
            composable<RegisterDestination> {
                RegisterRoute(
                    // El registro deja la sesión iniciada: se va directo a Home sin Login ni Registro en la pila.
                    onRegisterSuccess = {
                        navController.navigate(HomeDestination) {
                            popUpTo(navController.graph.id) { inclusive = true }
                        }
                    },
                    onLoginClick = { navController.popBackStack() }
                )
            }
            composable<HomeDestination> {
                HomeRoute(
                    onBookAppointmentClick = { navController.navigate(AppointmentDestination()) },
                    onMyAppointmentsClick = { navController.navigate(MyAppointmentsDestination) },
                    onRemindersClick = { navController.navigate(TelegramNotificationsDestination) },
                    onRecommendationClick = { navController.navigate(RecommendationDestination) },
                    onProfileClick = { navController.navigate(ProfileDestination) },
                    onLoggedOut = { navController.navigateToLoginClearingStack() }
                )
            }
            composable<ProfileDestination> {
                ProfileRoute(
                    onBack = { navController.popBackStack() },
                    onNotificationsClick = { navController.navigate(TelegramNotificationsDestination) },
                    onLoggedOut = { navController.navigateToLoginClearingStack() }
                )
            }
            composable<TelegramNotificationsDestination> {
                TelegramNotificationsRoute(
                    onBack = { navController.popBackStack() }
                )
            }
            composable<AppointmentDestination> {
                AppointmentRoute(
                    onBack = { navController.popBackStack() },
                    onAppointmentCreated = { navController.popBackStack() }
                )
            }
            composable<RecommendationDestination> {
                RecommendationRoute(
                    onBack = { navController.popBackStack() },
                    onBookAppointmentClick = { navController.navigate(AppointmentDestination()) }
                )
            }
            composable<MyAppointmentsDestination> {
                MyAppointmentsRoute(
                    onBack = { navController.popBackStack() },
                    onEditClick = { id -> navController.navigate(AppointmentDestination(id)) }
                )
            }
        }

        // La barra acompaña a todas las pantallas con sesión iniciada; en Login y Registro no se muestra.
        if (currentDestination != null && currentDestination.showsBottomBar()) {
            AppBottomBar(
                selectedTab = currentDestination.bottomBarTab(),
                onMyAppointmentsClick = { navController.navigateToTab(MyAppointmentsDestination) },
                onRecommendationClick = { navController.navigateToTab(RecommendationDestination) },
                onBookAppointmentClick = { navController.navigateToTab(AppointmentDestination(), singleTop = false) },
                onTelegramClick = { navController.navigateToTab(TelegramNotificationsDestination) },
                onProfileClick = { navController.navigateToTab(ProfileDestination) }
            )
        }
    }
}

private fun NavDestination.showsBottomBar(): Boolean =
    !hasRoute<LoginDestination>() && !hasRoute<RegisterDestination>()

private fun NavDestination.bottomBarTab(): BottomBarTab = when {
    hasRoute<MyAppointmentsDestination>() -> BottomBarTab.MyAppointments
    hasRoute<RecommendationDestination>() -> BottomBarTab.Recommendation
    hasRoute<TelegramNotificationsDestination>() -> BottomBarTab.Telegram
    hasRoute<ProfileDestination>() -> BottomBarTab.Profile
    else -> BottomBarTab.None
}

/**
 * Navegación desde la barra: se regresa a Home antes de abrir el destino, así la pila
 * no crece al saltar entre accesos y "atrás" siempre vuelve a Home.
 */
private fun <T : Any> NavHostController.navigateToTab(route: T, singleTop: Boolean = true) {
    navigate(route) {
        popUpTo<HomeDestination>()
        launchSingleTop = singleTop
    }
}

/** Al cerrar sesión o eliminar la cuenta no debe quedar ninguna pantalla privada en la pila. */
private fun NavHostController.navigateToLoginClearingStack() {
    navigate(LoginDestination) {
        popUpTo(graph.id) { inclusive = true }
    }
}
