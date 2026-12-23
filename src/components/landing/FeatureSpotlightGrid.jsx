import { motion } from 'framer-motion';
import { PLATFORM_FEATURES } from '@/data/landingData';

export function FeatureSpotlightGrid() {
  return (
    <section
      id="platform"
      className="relative overflow-hidden py-24 sm:py-32"
      style={{ backgroundColor: 'var(--bg-app)' }}
    >
      {/* Ambient radial lighting + fading fine grid (inspired by reference 2) */}
      <div
        className="pointer-events-none absolute inset-0 landing-fine-grid opacity-80"
        style={{
          maskImage:
            'radial-gradient(ellipse 75% 65% at 50% 42%, black 20%, transparent 78%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 65% at 50% 42%, black 20%, transparent 78%)',
        }}
      />
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full blur-[110px] opacity-30 dark:opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(37,99,235,0.55) 0%, rgba(6,182,212,0.28) 45%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)]/80 px-3.5 py-1 text-[11px] font-semibold tracking-wide backdrop-blur-sm"
            style={{ color: 'var(--text-secondary)' }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
            Enhance Urban Mobility
          </span>

          <h2
            className="mt-5 font-display text-3xl font-extrabold tracking-tight sm:text-5xl sm:leading-[1.1]"
            style={{ color: 'var(--text-primary)' }}
          >
            Why Choose{' '}
            <span className="bg-gradient-to-r from-blue-500 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
              URBANFLOW AI?
            </span>
          </h2>

          <p
            className="mt-4 text-sm leading-relaxed sm:text-base"
            style={{ color: 'var(--text-secondary)' }}
          >
            Built to unify demand forecasting, transparent dynamic pricing, weighted driver
            dispatch, and geospatial intelligence in one cohesive mobility platform.
          </p>
        </motion.div>

        {/* Refined 3x2 spotlight card grid */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PLATFORM_FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="spotlight-card group rounded-2xl p-7 text-center flex flex-col items-center"
              >
                <div
                  className="relative mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-500/30 shadow-inner transition-transform duration-200 group-hover:scale-105"
                  style={{
                    background:
                      'linear-gradient(145deg, rgba(37,99,235,0.22), rgba(6,182,212,0.12))',
                    boxShadow: '0 0 24px -6px rgba(6, 182, 212, 0.38)',
                    color: 'var(--accent-secondary)',
                  }}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <h3
                  className="font-display text-base font-bold tracking-tight"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {feature.title}
                </h3>

                <p
                  className="mt-2.5 text-[13px] leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
