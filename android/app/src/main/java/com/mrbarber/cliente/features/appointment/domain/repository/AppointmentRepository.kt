package com.mrbarber.cliente.features.appointment.domain.repository

import com.mrbarber.cliente.features.appointment.domain.model.Appointment
import com.mrbarber.cliente.features.appointment.domain.model.AppointmentUpdate
import com.mrbarber.cliente.features.appointment.domain.model.Barber
import com.mrbarber.cliente.features.appointment.domain.model.BarberAvailability
import com.mrbarber.cliente.features.appointment.domain.model.NewAppointment
import com.mrbarber.cliente.features.appointment.domain.model.OfferedService
import com.mrbarber.cliente.features.appointment.domain.model.Shop
import java.time.LocalDate
import java.time.OffsetDateTime

interface AppointmentRepository {
    suspend fun createAppointment(newAppointment: NewAppointment): Result<Appointment>
    suspend fun getShops(): Result<List<Shop>>
    suspend fun getOfferedServices(): Result<List<OfferedService>>
    suspend fun getBarbers(shopId: String): Result<List<Barber>>
    suspend fun getAvailability(
        shopId: String,
        date: LocalDate,
        serviceIds: List<String>
    ): Result<List<BarberAvailability>>

    suspend fun getMyAppointments(): Result<List<Appointment>>

    /** Citas del cliente cuyo inicio cae entre [from] y [to]; sin [statuses], en cualquier estado. */
    suspend fun getMyAppointmentHistory(
        from: OffsetDateTime,
        to: OffsetDateTime,
        statuses: List<String>? = null
    ): Result<List<Appointment>>

    suspend fun getAppointment(id: String): Result<Appointment>

    suspend fun updateAppointment(id: String, update: AppointmentUpdate): Result<Appointment>

    suspend fun cancelAppointment(id: String, reason: String? = null): Result<Appointment>

}
