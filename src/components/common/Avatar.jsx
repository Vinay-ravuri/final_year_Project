import { cn } from '@/utils/cn';
import { getInitials } from '@/utils/formatters';

const sizeStyles = {
  sm: 'h-7 w-7 text-[10px]',
  md: 'h-9 w-9 text-xs',
  lg: 'h-11 w-11 text-sm',
};

export function Avatar({ name, src, size = 'md', className }) {
  if (src) {
    return (
      <img
        src={src}
        alt={name || 'User avatar'}
        className={cn(
          'rounded-full object-cover border border-[var(--border-default)] shrink-0',
          sizeStyles[size] || sizeStyles.md,
          className
        )}
      />
    );
  }

  return (
    <div
      className={cn(
        'inline-flex items-center justify-center rounded-full font-bold text-white shrink-0 select-none',
        sizeStyles[size] || sizeStyles.md,
        className
      )}
      style={{
        background: 'linear-gradient(135deg, #2563eb 0%, #0891b2 100%)',
      }}
      aria-label={name || 'User initials'}
    >
      {getInitials(name || 'UF')}
    </div>
  );
}
