import { cn } from '@/utils/cn';

export function Logo({ collapsed = false, className }) {
  return (
    <div className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <div
        className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white shadow-sm"
        style={{
          background: 'linear-gradient(135deg, #2563eb 0%, #0891b2 55%, #0d9488 100%)',
        }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 16.5C4 13.5 6.8 11.5 10.5 11.5H14.5C17.2 11.5 19.5 9.6 19.5 6.8"
            stroke="white"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M6 19L11 19"
            stroke="rgba(255,255,255,0.72)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="19.5" cy="6.8" r="2.2" fill="white" />
          <circle cx="4" cy="16.5" r="2" fill="rgba(255,255,255,0.9)" />
        </svg>
      </div>

      {!collapsed && (
        <div className="flex flex-col leading-none">
          <div className="flex items-center gap-1.5">
            <span
              className="font-display text-[15px] font-extrabold tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              URBANFLOW
            </span>
            <span
              className="rounded px-1.5 py-0.5 text-[10px] font-bold tracking-wider uppercase"
              style={{
                backgroundColor: 'var(--accent-secondary-soft)',
                color: 'var(--accent-secondary)',
              }}
            >
              AI
            </span>
          </div>
          <span
            className="mt-0.5 text-[10px] font-medium tracking-wide uppercase"
            style={{ color: 'var(--text-muted)' }}
          >
            Mobility Intelligence
          </span>
        </div>
      )}
    </div>
  );
}
