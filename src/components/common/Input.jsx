import { forwardRef, useId } from 'react';
import { cn } from '@/utils/cn';

export const Input = forwardRef(function Input(
  {
    label,
    helperText,
    error,
    leftIcon,
    rightIcon,
    className,
    containerClassName,
    id,
    ...props
  },
  ref
) {
  const generatedId = useId();
  const inputId = id || generatedId;

  return (
    <div className={cn('flex flex-col gap-1.5', containerClassName)}>
      {label && (
        <label
          htmlFor={inputId}
          className="text-xs font-semibold tracking-wide"
          style={{ color: 'var(--text-secondary)' }}
        >
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {leftIcon && (
          <span
            className="pointer-events-none absolute left-3 flex items-center"
            style={{ color: 'var(--text-muted)' }}
          >
            {leftIcon}
          </span>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            'h-10 w-full rounded-lg border px-3 text-sm transition-colors duration-150',
            'bg-[var(--bg-surface-subtle)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]',
            'focus:bg-[var(--bg-surface)] focus:border-[var(--accent-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary-soft)]',
            error
              ? 'border-[var(--status-danger)] focus:border-[var(--status-danger)] focus:ring-[var(--status-danger-soft)]'
              : 'border-[var(--border-default)]',
            leftIcon && 'pl-9',
            rightIcon && 'pr-9',
            'disabled:opacity-60 disabled:cursor-not-allowed',
            className
          )}
          aria-invalid={Boolean(error)}
          {...props}
        />
        {rightIcon && (
          <span
            className="absolute right-3 flex items-center"
            style={{ color: 'var(--text-muted)' }}
          >
            {rightIcon}
          </span>
        )}
      </div>
      {error ? (
        <p className="text-xs font-medium" style={{ color: 'var(--status-danger)' }}>
          {error}
        </p>
      ) : helperText ? (
        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
          {helperText}
        </p>
      ) : null}
    </div>
  );
});
