import { CalendarDays, History, XCircle } from 'lucide-react';
import type { ComponentType } from 'react';

export type AppointmentTab = 'upcoming' | 'past' | 'cancelled';

interface TabDef {
  value: AppointmentTab;
  label: string;
  Icon: ComponentType<{ size?: number; 'aria-hidden'?: boolean }>;
}

const TABS: TabDef[] = [
  { value: 'upcoming', label: 'Próximas citas', Icon: CalendarDays },
  { value: 'past', label: 'Citas pasadas', Icon: History },
  { value: 'cancelled', label: 'Citas canceladas', Icon: XCircle }
];

interface AppointmentTabsProps {
  value: AppointmentTab;
  counts: Record<AppointmentTab, number>;
  onChange: (tab: AppointmentTab) => void;
}

export function AppointmentTabs({ value, counts, onChange }: AppointmentTabsProps) {
  const activeIndex = TABS.findIndex(({ value: tab }) => tab === value);

  return (
    <div
      role="tablist"
      aria-label="Filtrar citas"
      className="relative inline-grid w-max max-w-full grid-cols-3 overflow-x-auto rounded-full border border-white/10 bg-[#1A1A1A]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-0 w-1/3 rounded-full bg-(--accent) transition-transform duration-300 ease-in-out motion-reduce:transition-none"
        style={{ transform: `translateX(${activeIndex * 100}%)` }}
      />
      {TABS.map(({ value: tab, label, Icon }, index) => {
        const isActive = tab === value;

        return (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab)}
            className={`relative z-10 inline-flex cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap border-none bg-transparent px-6 py-3 text-sm font-semibold transition-colors ${
              index > 0 && !isActive ? 'border-l border-white/10' : ''
            } ${isActive ? 'text-[#111]' : 'text-(--text) hover:text-(--text-h)'}`}
          >
            <Icon size={18} aria-hidden={true} />
            {label}
            <span
              className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                isActive ? 'bg-black/30 text-(--text-h)' : 'bg-[#2C2C2C] text-(--text-h)'
              }`}
            >
              {counts[tab]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
