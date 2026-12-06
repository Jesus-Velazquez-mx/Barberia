package com.mrbarber.cliente.features.appointment.data.remote

import com.mrbarber.cliente.core.network.ApiResponse
import com.mrbarber.cliente.features.appointment.data.remote.dto.AppointmentResponseDto
import com.mrbarber.cliente.features.appointment.data.remote.dto.BarberAvailabilityDto
import com.mrbarber.cliente.features.appointment.data.remote.dto.BarberDto
import com.mrbarber.cliente.features.appointment.data.remote.dto.CancelAppointmentRequestDto
import com.mrbarber.cliente.features.appointment.data.remote.dto.CreateAppointmentRequestDto
import com.mrbarber.cliente.features.appointment.data.remote.dto.OfferedServiceDto
import com.mrbarber.cliente.features.appointment.data.remote.dto.ShopDto
import com.mrbarber.cliente.features.appointment.data.remote.dto.UpdateAppointmentRequestDto
import retrofit2.http.Body
import retrofit2.http.GET
import retrofit2.http.POST
import retrofit2.http.PUT
import retrofit2.http.Path
import retrofit2.http.Query

interface AppointmentApi {
    @POST("api/appointments")
    suspend fun create(@Body body: CreateAppointmentRequestDto): ApiResponse<AppointmentResponseDto>

    @GET("api/shops")
    suspend fun getShops(): ApiResponse<List<ShopDto>>

    @GET("api/offeredServices")
    suspend fun getOfferedServices(): ApiResponse<List<OfferedServiceDto>>

    @GET("api/shops/{id}/barbers")
    suspend fun getBarbers(@Path("id") shopId: String): ApiResponse<List<BarberDto>>

    /** `date` en formato YYYY-MM-DD (fecha del negocio); `serviceIds` se envía repitiendo el parámetro. */
    @GET("api/shops/{id}/availability")
    suspend fun getAvailability(
        @Path("id") shopId: String,
        @Query("date") date: String,
        @Query("serviceIds") serviceIds: List<String>
    ): ApiResponse<List<BarberAvailabilityDto>>

    /** Para un cliente devuelve solo sus citas; sin `from`/`to` el backend usa de hoy a 30 días. */
    @GET("api/appointments")
    suspend fun getMyAppointments(
        @Query("status") status: List<String>
    ): ApiResponse<List<AppointmentResponseDto>>

    /**
     * Mismo endpoint con un rango explícito por inicio programado (ISO 8601 con offset, máximo 366 días):
     * se usa para el historial. Sin `status` trae todos los estados.
     */
    @GET("api/appointments")
    suspend fun getMyAppointmentsInRange(
        @Query("from") from: String,
        @Query("to") to: String,
        @Query("status") status: List<String>? = null
    ): ApiResponse<List<AppointmentResponseDto>>

    @PUT("api/appointments/{id}")
    suspend fun update(
        @Path("id") id: String,
        @Body body: UpdateAppointmentRequestDto
    ): ApiResponse<AppointmentResponseDto>

    @PUT("api/appointments/{id}/cancel")
    suspend fun cancel(
        @Path("id") id: String,
        @Body body: CancelAppointmentRequestDto
    ): ApiResponse<AppointmentResponseDto>
}
