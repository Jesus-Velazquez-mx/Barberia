package com.mrbarber.cliente.features.appointment.domain.usecase

import com.mrbarber.cliente.features.appointment.domain.model.Appointment
import com.mrbarber.cliente.features.appointment.domain.repository.AppointmentRepository
import java.time.OffsetDateTime
import java.time.temporal.ChronoUnit
import javax.inject.Inject

class GetAppointmentHistoryUseCase @Inject constructor(
    private val repository: AppointmentRepository
) {
    /**
     * Citas del último año que ya comenzaron, en cualquier estado, más recientes primero.
     * Una activa que comenzó pero todavía no termina sigue en "Próximas", así que aquí se omite.
     * Las canceladas solo aparecen si su horario ya pasó: el rango termina ahora.
     */
    suspend operator fun invoke(): Result<List<Appointment>> {
        // Se trunca a segundos: el backend valida ISO 8601 y no necesita la precisión de nanosegundos.
        val now = OffsetDateTime.now().truncatedTo(ChronoUnit.SECONDS)
        return repository.getMyAppointmentHistory(from = now.minusDays(HISTORY_DAYS), to = now).map { list ->
            list.filter { !it.scheduledEnd.isAfter(now) || it.status !in Appointment.ACTIVE_STATUSES }
                .sortedByDescending { it.scheduledStart }
        }
    }

    companion object {
        /** El backend acepta rangos de hasta 366 días. */
        const val HISTORY_DAYS = 365L
    }
}
