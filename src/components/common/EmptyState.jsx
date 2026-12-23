import { Inbox } from 'lucide-react';
import { cn } from '@/utils/cn';

export function EmptyState({
  icon,
  title = 'No data available',
  description = 'Items will appear here once data is loaded or created.',
  action,
  className,
}) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border-default)] bg-[var(--bg-surface-subtle)]/40 px-6 py-12 text-center',
        className
      )}
    >
      <div
        className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-xs"
        style={{ color: 'var(--accent-secondary)' }}
      >
        {icon || <Inbox className="h-5 w-5" />}
      </div>
      <h3
        className="font-display text-sm font-bold"
        style={{ color: 'var(--text-primary)' }}
      >
        {title}
      </h3>
      <p
        className="mt-1 max-w-sm text-xs leading-relaxed"
        style={{ color: 'var(--text-muted)' }}
      >
        {description}
      </p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
