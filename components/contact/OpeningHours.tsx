import { Clock } from 'lucide-react';
import Card from '@/components/ui/Cards';
import { BUSINESS } from '@/lib/constants';

/* ---- OpeningHours: hours card, data from BUSINESS ---- */

export default function OpeningHours({ className = '' }: { className?: string }) {
  return (
    <Card hover="simple" className={className}>
      <div className="flex items-center gap-3 mb-5">
        <Clock aria-hidden="true" className="w-4 h-4 text-[var(--text-muted)]" />
        <p className="text-label-sm font-medium uppercase text-[var(--text-muted)]">
          Opening Hours
        </p>
      </div>

      <div className="p-4 bg-base-secondary border border-[var(--border)] divide-y divide-[var(--border)]">
        {BUSINESS.openingHours.rows.map((row) => (
          <div key={row.days} className="flex items-center justify-between gap-4 py-3 first:pt-0">
            <span className="text-body-md text-[var(--text-primary)] font-medium">{row.days}</span>
            <span className="text-body-md text-[var(--text-primary)] font-medium whitespace-nowrap">{row.hours}</span>
          </div>
        ))}
        <p className="text-body-md text-[var(--text-primary)] font-medium pt-3">{BUSINESS.openingHours.emergency}</p>
      </div>
    </Card>
  );
}
