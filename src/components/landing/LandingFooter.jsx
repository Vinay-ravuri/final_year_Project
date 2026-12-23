import { Link } from 'react-router-dom';
import { Logo } from '@/components/common';

const FOOTER_COLUMNS = [
  {
    title: 'Platform',
    links: [
      { label: 'Foundation Hub', to: '/dashboard' },
      { label: 'Design System', to: '/design-system' },
      { label: 'Admin Analytics', to: '/admin/analytics' },
    ],
  },
  {
    title: 'Mobility Apps',
    links: [
      { label: 'Passenger Booking', to: '/passenger/book' },
      { label: 'Ride History', to: '/passenger/history' },
      { label: 'Driver Console', to: '/driver/dashboard' },
      { label: 'Live Tracking (Sim)', to: '/driver/tracking' },
    ],
  },
  {
    title: 'AI Intelligence',
    links: [
      { label: 'Demand Prediction', to: '/analytics/demand' },
      { label: 'Dynamic Pricing', to: '/analytics/pricing' },
      { label: 'Driver Matching', to: '/analytics/matching' },
      { label: 'ML Model Analytics', to: '/analytics/models' },
    ],
  },
  {
    title: 'Account',
    links: [
      { label: 'Sign In', to: '/login' },
      { label: 'Register', to: '/register' },
      { label: 'Profile', to: '/profile' },
      { label: 'Settings', to: '/settings' },
    ],
  },
];

export function LandingFooter() {
  return (
    <footer
      className="border-t border-[var(--border-subtle)]"
      style={{ backgroundColor: 'var(--bg-canvas)' }}
    >
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <Logo />
            <p
              className="max-w-xs text-xs leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              Intelligent Urban Mobility, Demand Prediction, Dynamic Pricing and Driver
              Matching Platform. Built as a modular React SaaS frontend prepared for
              FastAPI and ML model integration.
            </p>
            <p
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)] px-3 py-1 text-[11px] font-medium"
              style={{ color: 'var(--text-muted)' }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
              Frontend Demo Mode · No live backend connected
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h4
                  className="font-display text-xs font-bold tracking-wider uppercase"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {col.title}
                </h4>
                <ul className="mt-3.5 space-y-2.5">
                  {col.links.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="text-xs transition-colors hover:text-[var(--accent-secondary)]"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div
          className="mt-12 flex flex-col gap-2 border-t border-[var(--border-subtle)] pt-6 text-xs sm:flex-row sm:items-center sm:justify-between"
          style={{ color: 'var(--text-muted)' }}
        >
          <span>&copy; 2026 URBANFLOW AI. Engineering Capstone Frontend.</span>
          <span>Crafted with React, Tailwind CSS, Framer Motion, Recharts &amp; Leaflet.</span>
        </div>
      </div>
    </footer>
  );
}
