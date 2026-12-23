import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { cn } from '@/utils/cn';
import { Card } from './Card';
import { Badge } from './Badge';

export function StatCard({
  label,
  value,
  delta,
  trend = 'up',
  helper,
  icon,
  className,
}) {
  const isPositive = trend === 'up';

  return (
    <Card interactive className={cn('p-5', className)}>
      <div className="flex items-start justify-between gap-3">
        <span
          className="text-xs font-semibold tracking-wide"
          style={{ color: 'var(--text-muted)' }}
        >
          {label}
        </span>
        {icon && (
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
            style={{
              backgroundColor: 'var(--accent-primary-soft)',
              color: 'var(--accent-primary)',
            }}
          >
            {icon}
          </div>
        )}
      </div>

      <div className="mt-3 flex items-baseline justify-between gap-2">
        <span
          className="font-display text-2xl font-extrabold tracking-tight tabular-nums"
          style={{ color: 'var(--text-primary)' }}
        >
          {value}
        </span>
        {delta && (
          <Badge tone={isPositive ? 'success' : 'warning'} size="xs">
            {isPositive ? (
              <ArrowUpRight className="h-3 w-3" />
            ) : (
              <ArrowDownRight className="h-3 w-3" />
            )}
            {delta}
          </Badge>
        )}
      </div>

      {helper && (
        <p className="mt-2 text-xs" style={{ color: 'var(--text-muted)' }}>
          {helper}
        </p>
      )}
    </Card>
  );
}
