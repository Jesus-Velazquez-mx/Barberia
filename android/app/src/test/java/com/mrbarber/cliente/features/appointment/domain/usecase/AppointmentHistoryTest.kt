package com.mrbarber.cliente.features.appointment.domain.usecase

import com.mrbarber.cliente.features.appointment.domain.model.Appointment
import com.mrbarber.cliente.features.appointment.domain.model.AppointmentUpdate
import com.mrbarber.cliente.features.appointment.domain.model.Barber
import com.mrbarber.cliente.features.appointment.domain.model.BarberAvailability
import com.mrbarber.cliente.features.appointment.domain.model.NewAppointment
import com.mrbarber.cliente.features.appointment.domain.model.OfferedService
import com.mrbarber.cliente.features.appointment.domain.model.Shop
import com.mrbarber.cliente.features.appointment.domain.repository.AppointmentRepository
import kotlinx.coroutines.runBlocking
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test
import java.time.Duration
import java.time.LocalDate
import java.time.OffsetDateTime

class AppointmentHistoryTest {
    private val now = OffsetDateTime.now()

    private fun appointment(id: String, status: String, start: OffsetDateTime, minutes: Long = 60) = Appointment(
        id = id, shopId = "s", barberId = "b", serviceIds = emptyList(), status = status,
        scheduledStart = start, scheduledEnd = start.plusMinutes(minutes), notes = null
    )

    /** Simula el filtro del backend: por inicio programado dentro del rango y, si se pide, por estado. */
    private class FakeRepository(val all: List<Appointment>) : AppointmentRepository {
        val ranges = mutableListOf<Pair<OffsetDateTime, OffsetDateTime>>()

        override suspend fun getMyAppointmentHistory(
            from: OffsetDateTime,
            to: OffsetDateTime,
            statuses: List<String>?
        ): Result<List<Appointment>> {
            synchronized(ranges) { ranges += from to to }
            return Result.success(
                all.filter { a ->
                    !a.scheduledStart.isBefore(from) && !a.scheduledStart.isAfter(to) &&
                        (statuses == null || a.status in statuses)
                }
            )
        }

        override suspend fun createAppointment(newAppointment: NewAppointment): Result<Appointment> = TODO()
        override suspend fun getShops(): Result<List<Shop>> = TODO()
        override suspend fun getOfferedServices(): Result<List<OfferedService>> = TODO()
        override suspend fun getBarbers(shopId: String): Result<List<Barber>> = TODO()
        override suspend fun getAvailability(
            shopId: String,
            date: LocalDate,
            serviceIds: List<String>
        ): Result<List<BarberAvailability>> = TODO()
        override suspend fun getMyAppointments(): Result<List<Appointment>> = TODO()
        override suspend fun getAppointment(id: String): Result<Appointment> = TODO()
        override suspend fun updateAppointment(id: String, update: AppointmentUpdate): Result<Appointment> = TODO()
        override suspend fun cancelAppointment(id: String, reason: String?): Result<Appointment> = TODO()
    }

    @Test
    fun `incluye las terminadas en cualquier estado, de la mas reciente a la mas antigua`() = runBlocking {
        val repository = FakeRepository(
            listOf(
                appointment("viejo", "completed", now.minusDays(40)),
                appointment("cancelada", "cancelled", now.minusDays(2)),
                appointment("no-show", "no_show", now.minusDays(10)),
                appointment("sin-marcar", "scheduled", now.minusDays(1))
            )
        )

        val result = GetAppointmentHistoryUseCase(repository)().getOrThrow()

        assertEquals(listOf("sin-marcar", "cancelada", "no-show", "viejo"), result.map { it.id })
    }

    @Test
    fun `una activa en curso se queda en proximas, una en atencion pasa al historial`() = runBlocking {
        val repository = FakeRepository(
            listOf(
                appointment("en-curso", "scheduled", now.minusMinutes(10)),
                appointment("en-atencion", "checked_in", now.minusMinutes(10))
            )
        )

        val result = GetAppointmentHistoryUseCase(repository)().getOrThrow()

        assertEquals(listOf("en-atencion"), result.map { it.id })
    }

    @Test
    fun `el rango no excede el maximo que acepta el backend`() = runBlocking {
        val repository = FakeRepository(emptyList())

        GetAppointmentHistoryUseCase(repository)()

        assertEquals(2, repository.ranges.size)
        repository.ranges.forEach { (from, to) -> assertTrue(Duration.between(from, to).toDays() <= 366) }
    }

    @Test
    fun `las canceladas con horario futuro tambien aparecen, pero no las activas futuras`() = runBlocking {
        val repository = FakeRepository(
            listOf(
                appointment("cancelada-futura", "cancelled", now.plusDays(5)),
                appointment("activa-futura", "scheduled", now.plusDays(3)),
                appointment("completada", "completed", now.minusDays(3))
            )
        )

        val result = GetAppointmentHistoryUseCase(repository)().getOrThrow()

        assertEquals(listOf("cancelada-futura", "completada"), result.map { it.id })
    }
}
