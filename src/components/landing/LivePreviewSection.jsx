import { motion } from 'framer-motion';
import { ArrowRight, BarChart3, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { UrbanAreaChart } from '@/components/charts';
import { UrbanMapPreview } from '@/components/maps';
import { Badge } from '@/components/common';
import { foundationHourlyDemand, foundationZones } from '@/data/mockFoundation';

export function LivePreviewSection() {
  return (
    <section
      id="live-preview"
      className="relative overflow-hidden py-24 sm:py-28"
      style={{ backgroundColor: 'var(--bg-app)' }}
    >
      <div
        className="pointer-events-none absolute right-0 top-1/3 h-[380px] w-[520px] rounded-full blur-[120px] opacity-25"
        style={{ background: 'radial-gradient(circle, rgba(20,184,166,0.5), transparent 70%)' }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)] px-3.5 py-1 text-[11px] font-semibold tracking-wide"
            style={{ color: 'var(--text-secondary)' }}
          >
            <BarChart3 className="h-3.5 w-3.5" style={{ color: 'var(--accent-secondary)' }} />
            Live Interactive Workspace
          </span>
          <h2
            className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
            style={{ color: 'var(--text-primary)' }}
          >
            Real Charts &amp; Maps — Not Static Mockups
          </h2>
          <p className="mt-3 text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
            Switch Light / Dark mode above and watch the command frame, demand chart, and
            OpenStreetMap tile engine adapt instantly.
          </p>
        </div>

        {/* Framed SaaS browser window */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 overflow-hidden rounded-2xl border border-[var(--border-default)] shadow-[var(--shadow-lg)] ai-accent-glow"
          style={{ backgroundColor: 'var(--bg-surface)' }}
        >
          {/* Window chrome */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)]/75 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              <span
                className="ml-3 text-[11px] font-medium"
                style={{ color: 'var(--text-muted)' }}
              >
                urbanflow.ai / command-preview
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Badge tone="cyan" size="xs" dot>
                Demo Data
              </Badge>
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-1 text-xs font-bold transition-colors hover:opacity-80"
                style={{ color: 'var(--accent-primary)' }}
              >
                Enter Full App <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Interactive chart + map */}
          <div className="grid grid-cols-1 gap-6 p-5 sm:p-6 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h3
                    className="font-display text-sm font-bold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Hourly Urban Ride Demand (Sample)
                  </h3>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    Hover any point to inspect sample rides vs. baseline
                  </p>
                </div>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/55 p-3">
                <UrbanAreaChart data={foundationHourlyDemand} height={260} />
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h3
                    className="font-display text-sm font-bold inline-flex items-center gap-1.5"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    <MapPin className="h-3.5 w-3.5" style={{ color: 'var(--accent-secondary)' }} />
                    City Demand Zones (OSM)
                  </h3>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    Click any zone overlay for demo multiplier details
                  </p>
                </div>
              </div>
              <UrbanMapPreview zones={foundationZones} height="284px" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
