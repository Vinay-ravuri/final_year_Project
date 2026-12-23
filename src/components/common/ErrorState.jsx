import { AlertTriangle, RotateCcw } from 'lucide-react';
import { cn } from '@/utils/cn';
import { Button } from './Button';

export function ErrorState({
  title = 'Unable to load section',
  message = 'Something went wrong while fetching this preview. Please retry.',
  onRetry,
  className,
}) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-xl border border-[var(--status-danger)]/25 bg-[var(--status-danger-soft)]/50 px-6 py-10 text-center',
        className
      )}
      role="alert"
    >
      <div
        className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl"
        style={{
          backgroundColor: 'var(--status-danger-soft)',
          color: 'var(--status-danger)',
        }}
      >
        <AlertTriangle className="h-5 w-5" />
      </div>
      <h3 className="font-display text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
        {title}
      </h3>
      <p className="mt-1 max-w-md text-xs" style={{ color: 'var(--text-secondary)' }}>
        {message}
      </p>
      {onRetry && (
        <Button
          variant="outline"
          size="sm"
          onClick={onRetry}
          leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
          className="mt-4"
        >
          Retry
        </Button>
      )}
    </div>
  );
}
