package com.mrbarber.cliente.features.appointment.domain.usecase

import com.mrbarber.cliente.features.appointment.domain.model.Appointment
import com.mrbarber.cliente.features.appointment.domain.repository.AppointmentRepository
import kotlinx.coroutines.async
import kotlinx.coroutines.coroutineScope
import java.time.OffsetDateTime
import java.time.temporal.ChronoUnit
import javax.inject.Inject

class GetAppointmentHistoryUseCase @Inject constructor(
    private val repository: AppointmentRepository
) {
    /**
     * Historial, más recientes primero:
     * - Citas del último año que ya comenzaron, en cualquier estado. Una activa que comenzó pero
     *   todavía no termina sigue en "Próximas", así que aquí se omite.
     * - Citas canceladas con horario futuro: solo se cancela con anticipación, así que una cancelada
     *   casi siempre cae después de ahora y no aparecería en la consulta anterior.
     */
    suspend operator fun invoke(): Result<List<Appointment>> = coroutineScope {
        // Se trunca a segundos: el backend valida ISO 8601 y no necesita la precisión de nanosegundos.
        val now = OffsetDateTime.now().truncatedTo(ChronoUnit.SECONDS)
        val past = async { repository.getMyAppointmentHistory(from = now.minusDays(HISTORY_DAYS), to = now) }
        val cancelledAhead = async {
            repository.getMyAppointmentHistory(
                from = now,
                to = now.plusDays(HISTORY_DAYS),
                statuses = listOf(CANCELLED)
            )
        }

        val pastList = past.await().getOrElse { return@coroutineScope Result.failure(it) }
        val cancelledList = cancelledAhead.await().getOrElse { return@coroutineScope Result.failure(it) }

        Result.success(
            (pastList.filter { !it.scheduledEnd.isAfter(now) || it.status !in Appointment.ACTIVE_STATUSES } +
                cancelledList)
                // Una cancelada que empieza justo "ahora" puede venir en las dos consultas.
                .distinctBy { it.id }
                .sortedByDescending { it.scheduledStart }
        )
    }

    companion object {
        /** El backend acepta rangos de hasta 366 días. */
        const val HISTORY_DAYS = 365L
        private const val CANCELLED = "cancelled"
    }
}
