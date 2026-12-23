import { cn } from '@/utils/cn';

const toneStyles = {
  neutral: 'bg-[var(--bg-surface-subtle)] text-[var(--text-secondary)] border-[var(--border-subtle)]',
  primary: 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] border-transparent',
  cyan: 'bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)] border-transparent',
  teal: 'bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] border-transparent',
  success: 'bg-[var(--status-success-soft)] text-[var(--status-success)] border-transparent',
  warning: 'bg-[var(--status-warning-soft)] text-[var(--status-warning)] border-transparent',
  danger: 'bg-[var(--status-danger-soft)] text-[var(--status-danger)] border-transparent',
  info: 'bg-[var(--status-info-soft)] text-[var(--status-info)] border-transparent',
};

const dotColors = {
  neutral: 'var(--text-muted)',
  primary: 'var(--accent-primary)',
  cyan: 'var(--accent-secondary)',
  teal: 'var(--accent-teal)',
  success: 'var(--status-success)',
  warning: 'var(--status-warning)',
  danger: 'var(--status-danger)',
  info: 'var(--status-info)',
};

export function Badge({
  children,
  tone = 'neutral',
  dot = false,
  size = 'sm',
  className,
  ...props
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border font-semibold whitespace-nowrap',
        size === 'xs' ? 'px-2 py-0.5 text-[10px] tracking-wide' : 'px-2.5 py-0.5 text-[11px]',
        toneStyles[tone] || toneStyles.neutral,
        className
      )}
      {...props}
    >
      {dot && (
        <span
          className="h-1.5 w-1.5 rounded-full shrink-0"
          style={{ backgroundColor: dotColors[tone] || dotColors.neutral }}
        />
      )}
      {children}
    </span>
  );
}
