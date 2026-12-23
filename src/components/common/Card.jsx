import { cn } from '@/utils/cn';

const variantClasses = {
  default: 'surface-card',
  elevated: 'surface-elevated',
  subtle: 'bg-[var(--bg-surface-subtle)] border border-[var(--border-subtle)]',
  ai: 'surface-card ai-accent-glow',
};

export function Card({
  children,
  className,
  variant = 'default',
  interactive = false,
  ...props
}) {
  return (
    <div
      className={cn(
        'rounded-xl transition-all duration-200',
        variantClasses[variant] || variantClasses.default,
        interactive &&
          'hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-md)]',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className, ...props }) {
  return (
    <div
      className={cn(
        'flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] px-5 py-4',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardTitle({ children, className, ...props }) {
  return (
    <h3
      className={cn('font-display text-sm font-bold tracking-tight', className)}
      style={{ color: 'var(--text-primary)' }}
      {...props}
    >
      {children}
    </h3>
  );
}

export function CardDescription({ children, className, ...props }) {
  return (
    <p
      className={cn('mt-0.5 text-xs', className)}
      style={{ color: 'var(--text-muted)' }}
      {...props}
    >
      {children}
    </p>
  );
}

export function CardContent({ children, className, ...props }) {
  return (
    <div className={cn('p-5', className)} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({ children, className, ...props }) {
  return (
    <div
      className={cn(
        'flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] px-5 py-3.5',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
