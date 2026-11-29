import { useMemo } from 'react';
import { Star } from 'lucide-react';
import { DataTable, type DataTableColumn, type DataTableProps } from '../common/DataTableComponent';
import type { ClientRecord } from '../../types/clientType';
import type { LoyaltyStatus } from '../../types/loyaltyType';
import { getGenderLabel } from '../../utils/genderOptions';
import { resolveClientLoyalty } from '../../utils/loyaltyUtils';
import { formatPhone, joinFullName } from '../../utils/personUtils';

const BASE_COLUMNS: DataTableColumn<ClientRecord>[] = [
  {
    key: 'name',
    header: 'Nombre completo',
    render: (client) => <span className="font-semibold">{joinFullName(client)}</span>
  },
  { key: 'phone', header: 'Teléfono', render: (client) => formatPhone(client.phone) },
  {
    key: 'email',
    header: 'Correo electrónico',
    render: (client) => <span className="text-[var(--text)]">{client.email}</span>
  },
  {
    key: 'gender',
    header: 'Género',
    render: (client) => <span className="text-[var(--text)]">{getGenderLabel(client.gender)}</span>
  }
];

interface ClientLoyaltyCellProps {
  completedServicesCount: number;
  threshold: number | null;
  loyaltyStatus?: LoyaltyStatus;
  lookupFailed: boolean;
}

function ClientLoyaltyCell({ completedServicesCount, threshold, loyaltyStatus, lookupFailed }: ClientLoyaltyCellProps) {
  const loyalty = resolveClientLoyalty(completedServicesCount, threshold, loyaltyStatus, lookupFailed);

  if (loyalty.status === 'unknown') {
    return <span className="tabular-nums text-[var(--text)]">{loyalty.count}</span>;
  }

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center gap-2">
        <span
          className={`font-semibold tabular-nums ${
            loyalty.rewardAppliesOnNextBooking ? 'text-[var(--accent)]' : 'text-[var(--text-h)]'
          }`}
        >
          {loyalty.count}/{loyalty.threshold}
        </span>
        <div
          role="progressbar"
          aria-label="Progreso hacia la siguiente recompensa"
          aria-valuenow={Math.min(loyalty.count, loyalty.threshold)}
          aria-valuemin={0}
          aria-valuemax={loyalty.threshold}
          className="h-1.5 w-16 overflow-hidden rounded-full bg-white/10"
        >
          <div
            className={`h-full rounded-full transition-all ${
              loyalty.count >= loyalty.threshold ? 'bg-[var(--accent)]' : 'bg-[var(--accent)]/70'
            }`}
            style={{ width: `${loyalty.progressPercent}%` }}
          />
        </div>
      </div>

      {loyalty.rewardAppliesOnNextBooking ? (
        <span className="inline-flex w-fit items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--accent)]/55 bg-[var(--accent)]/15 px-2.5 py-0.5 text-xs font-semibold text-[var(--accent)]">
          <Star size={11} fill="currentColor" aria-hidden="true" />
          Próxima cita con servicio gratis
        </span>
      ) : (
        loyalty.hasOpenRewardAppointment && (
          <span className="inline-flex w-fit items-center whitespace-nowrap rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-xs font-medium text-[var(--text)]">
            Recompensa agendada
          </span>
        )
      )}
    </div>
  );
}

interface ClientTableProps extends Omit<DataTableProps<ClientRecord>, 'columns' | 'getRowKey' | 'getRowLabel'> {
  loyaltyThreshold?: number | null;
  loyaltyByClientId?: Record<string, LoyaltyStatus>;
  failedLoyaltyClientIds?: ReadonlySet<string>;
}

export function ClientTable({
  loyaltyThreshold = null,
  loyaltyByClientId,
  failedLoyaltyClientIds,
  ...props
}: ClientTableProps) {
  const columns = useMemo<DataTableColumn<ClientRecord>[]>(
    () => [
      ...BASE_COLUMNS,
      {
        key: 'services',
        header: 'Servicios',
        render: (client) => (
          <ClientLoyaltyCell
            completedServicesCount={client.completedServicesCount}
            threshold={loyaltyThreshold}
            loyaltyStatus={loyaltyByClientId?.[client.id]}
            lookupFailed={failedLoyaltyClientIds?.has(client.id) ?? false}
          />
        )
      }
    ],
    [loyaltyThreshold, loyaltyByClientId, failedLoyaltyClientIds]
  );

  return (
    <DataTable<ClientRecord>
      columns={columns}
      getRowKey={(client) => client.id}
      getRowLabel={joinFullName}
      {...props}
    />
  );
}
