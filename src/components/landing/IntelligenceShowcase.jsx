import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Sparkles, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import smartCityGrid from '@/assets/smart-city-grid.jpg';
import mobilityHub from '@/assets/mobility-ev-hub.jpg';

const SHOWCASE_ROWS = [
  {
    id: 'ai-grid',
    badge: 'Spatial AI Engine',
    badgeIcon: Sparkles,
    title: 'See Urban Demand Before It Peaks',
    description:
      'High-resolution zone monitoring combines hourly ride baselines with forecast models (Linear Regression, Random Forest, XGBoost) so operators spot corridor pressure early.',
    bullets: [
      'Zone-wise peak & balanced demand states',
      'Historical vs. predicted curve comparisons',
      'Clear demo labels until real model metrics load',
    ],
    ctaLabel: 'Explore Demand Prediction',
    ctaTo: '/analytics/demand',
    image: smartCityGrid,
    imageAlt: 'Top-down night aerial view of illuminated city highway arteries',
    overlayStat: { label: 'Sample Corridor Ratio', value: '1.42x', sub: 'Demo Zone Index' },
    reverse: false,
  },
  {
    id: 'fleet-ops',
    badge: 'Rule-Based Pricing & Dispatch',
    badgeIcon: Zap,
    title: 'Balanced Fares & Smarter Fleet Matching',
    description:
      'Dynamic pricing relies on a transparent, capped demand-to-supply formula — never opaque black-box markups. Driver matching compares nearest-driver vs. weighted scoring.',
    bullets: [
      'Deterministic surge cap indicator & breakdown',
      'Weighted score using ETA, distance & rating',
      'Interactive simulated GPS tracking preview',
    ],
    ctaLabel: 'Open Driver & Pricing Modules',
    ctaTo: '/analytics/pricing',
    image: mobilityHub,
    imageAlt: 'Electric SUV parked outside a glowing glass urban mobility hub',
    overlayStat: { label: 'Mean Dispatch ETA', value: '3.6 min', sub: 'Simulated Demo' },
    reverse: true,
  },
];

export function IntelligenceShowcase() {
  return (
    <section
      id="intelligence"
      className="border-y border-[var(--border-subtle)] py-24 sm:py-28"
      style={{ backgroundColor: 'var(--bg-canvas)' }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-24">
        {SHOWCASE_ROWS.map((row) => {
          const BadgeIcon = row.badgeIcon;
          return (
            <div
              key={row.id}
              className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
            >
              {/* Text column */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className={`lg:col-span-5 space-y-5 ${row.reverse ? 'lg:order-2' : 'lg:order-1'}`}
              >
                <span
                  className="inline-flex items-center gap-2 rounded-full border border-cyan-500/25 bg-[var(--accent-secondary-soft)] px-3.5 py-1 text-[11px] font-semibold tracking-wide"
                  style={{ color: 'var(--accent-secondary)' }}
                >
                  <BadgeIcon className="h-3.5 w-3.5" />
                  {row.badge}
                </span>

                <h3
                  className="font-display text-2xl font-extrabold tracking-tight sm:text-4xl sm:leading-[1.15]"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {row.title}
                </h3>

                <p
                  className="text-sm leading-relaxed sm:text-[15px]"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {row.description}
                </p>

                <ul className="space-y-2.5 pt-1">
                  {row.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-center gap-2.5 text-sm"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0"
                        style={{ color: 'var(--accent-teal)' }}
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <Link
                    to={row.ctaTo}
                    className="group inline-flex items-center gap-2 text-sm font-bold transition-colors"
                    style={{ color: 'var(--accent-secondary)' }}
                  >
                    {row.ctaLabel}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>

              {/* Visual photo card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className={`lg:col-span-7 ${row.reverse ? 'lg:order-1' : 'lg:order-2'}`}
              >
                <div className="group relative overflow-hidden rounded-2xl border border-[var(--border-default)] shadow-[var(--shadow-lg)]">
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={row.image}
                      alt={row.imageAlt}
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050a14]/75 via-transparent to-transparent" />

                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 sm:bottom-6 sm:left-6 sm:right-6">
                    <div className="rounded-xl border border-white/15 bg-[#070d1a]/82 px-4 py-3 backdrop-blur-md">
                      <p className="text-[10px] font-semibold tracking-wider text-slate-300 uppercase">
                        {row.overlayStat.label}
                      </p>
                      <div className="mt-0.5 flex items-baseline gap-2">
                        <span className="font-display text-xl font-extrabold text-white tabular-nums">
                          {row.overlayStat.value}
                        </span>
                        <span className="text-[11px] font-medium text-cyan-300">
                          {row.overlayStat.sub}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
