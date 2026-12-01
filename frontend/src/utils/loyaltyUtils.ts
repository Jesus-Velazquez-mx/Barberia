import type { LoyaltyStatus } from '../types/loyaltyType';

export type ClientLoyaltyDisplay =
    | { status: 'unknown'; count: number }
    | {
          status: 'ready';
          count: number;
          threshold: number;
          progressPercent: number;
          rewardAppliesOnNextBooking: boolean;
          hasOpenRewardAppointment: boolean;
          isPendingCheck: boolean;
      };

/**
 * Deriva la vista de progreso de lealtad de un cliente combinando su contador,
 * el umbral entregado por la API y, si ya se consultó, su estado completo.
 */
export function resolveClientLoyalty(
    completedServicesCount: number,
    threshold: number | null,
    loyaltyStatus?: LoyaltyStatus,
    lookupFailed = false
): ClientLoyaltyDisplay {
    if (loyaltyStatus) {
        const count = Math.max(0, loyaltyStatus.completedServicesCount);
        const resolvedThreshold = loyaltyStatus.threshold;
        if (resolvedThreshold <= 0) {
            return { status: 'unknown', count };
        }

        return {
            status: 'ready',
            count,
            threshold: resolvedThreshold,
            progressPercent: Math.min(100, Math.round((count / resolvedThreshold) * 100)),
            rewardAppliesOnNextBooking: loyaltyStatus.rewardAppliesOnNextBooking,
            hasOpenRewardAppointment: loyaltyStatus.hasOpenRewardAppointment,
            isPendingCheck: false
        };
    }

    const count = Math.max(0, completedServicesCount);

    if (threshold !== null && threshold > 0) {
        const progressPercent = Math.min(100, Math.round((count / threshold) * 100));

        if (count < threshold) {
            return {
                status: 'ready',
                count,
                threshold,
                progressPercent,
                rewardAppliesOnNextBooking: false,
                hasOpenRewardAppointment: false,
                isPendingCheck: false
            };
        }

        if (lookupFailed) {
            return {
                status: 'ready',
                count,
                threshold,
                progressPercent,
                rewardAppliesOnNextBooking: true,
                hasOpenRewardAppointment: false,
                isPendingCheck: false
            };
        }

        return {
            status: 'ready',
            count,
            threshold,
            progressPercent,
            rewardAppliesOnNextBooking: false,
            hasOpenRewardAppointment: false,
            isPendingCheck: true
        };
    }

    return { status: 'unknown', count };
}
