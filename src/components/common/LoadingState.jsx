import { Loader2 } from 'lucide-react';
import { cn } from '@/utils/cn';

export function LoadingState({
  label = 'Loading urban mobility data...',
  variant = 'spinner',
  rows = 3,
  className,
}) {
  if (variant === 'skeleton') {
    return (
      <div className={cn('space-y-3', className)} aria-busy="true">
        {Array.from({ length: rows }).map((_, idx) => (
          <div
            key={idx}
            className="h-14 w-full animate-pulse rounded-xl bg-[var(--bg-surface-subtle)] border border-[var(--border-subtle)]"
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn(
        'flex min-h-[180px] flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-[var(--border-default)] p-8 text-center',
        className
      )}
      role="status"
      aria-live="polite"
    >
      <div
        className="flex h-10 w-10 items-center justify-center rounded-full"
        style={{ backgroundColor: 'var(--accent-primary-soft)', color: 'var(--accent-primary)' }}
      >
        <Loader2 className="h-5 w-5 animate-spin" />
      </div>
      <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
        {label}
      </p>
    </div>
  );
}
