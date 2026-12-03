package com.mrbarber.cliente.features.loyalty.di

import com.mrbarber.cliente.features.loyalty.data.remote.LoyaltyApi
import com.mrbarber.cliente.features.loyalty.data.repository.LoyaltyRepositoryImpl
import com.mrbarber.cliente.features.loyalty.domain.repository.LoyaltyRepository
import dagger.Binds
import dagger.Module
import dagger.Provides
import dagger.hilt.InstallIn
import dagger.hilt.components.SingletonComponent
import retrofit2.Retrofit
import retrofit2.create
import javax.inject.Singleton

@Module
@InstallIn(SingletonComponent::class)
abstract class LoyaltyModule {

    @Binds
    @Singleton
    abstract fun bindLoyaltyRepository(impl: LoyaltyRepositoryImpl): LoyaltyRepository

    companion object {
        @Provides
        @Singleton
        fun provideLoyaltyApi(retrofit: Retrofit): LoyaltyApi = retrofit.create()
    }
}
