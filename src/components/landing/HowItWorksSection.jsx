import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroAerial from '@/assets/urban-mobility-hero.jpg';
import { HOW_IT_WORKS_STEPS, TECH_STACK_ITEMS } from '@/data/landingData';

export function HowItWorksSection() {
  return (
    <>
      {/* How It Works */}
      <section
        id="how-it-works"
        className="border-t border-[var(--border-subtle)] py-24 sm:py-28"
        style={{ backgroundColor: 'var(--bg-canvas)' }}
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)] px-3.5 py-1 text-[11px] font-semibold tracking-wide"
              style={{ color: 'var(--text-secondary)' }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
              System Architecture Flow
            </span>
            <h2
              className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
              style={{ color: 'var(--text-primary)' }}
            >
              How URBANFLOW AI Operates
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {HOW_IT_WORKS_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="spotlight-card rounded-2xl p-7"
              >
                <span className="font-display text-3xl font-extrabold tracking-tight bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
                  {item.step}
                </span>
                <h3
                  className="mt-4 font-display text-base font-bold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {item.title}
                </h3>
                <p
                  className="mt-2 text-xs leading-relaxed sm:text-[13px]"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Tech Stack Strip */}
          <div id="tech-stack" className="mt-20 text-center">
            <p
              className="text-[11px] font-bold tracking-widest uppercase"
              style={{ color: 'var(--text-muted)' }}
            >
              Engineered With Modern Web &amp; ML Foundations
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {TECH_STACK_ITEMS.map((tech) => (
                <div
                  key={tech.name}
                  className="flex items-center gap-2 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)] px-4 py-2 text-xs shadow-xs"
                >
                  <span className="font-bold" style={{ color: 'var(--text-primary)' }}>
                    {tech.name}
                  </span>
                  <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
                    {tech.role}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final Cinematic CTA Banner */}
      <section className="py-20 px-5 sm:px-8" style={{ backgroundColor: 'var(--bg-app)' }}>
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-cyan-500/20 shadow-2xl">
          <img
            src={heroAerial}
            alt="Night aerial view of modern illuminated urban highway interchange"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#040914]/94 via-[#061022]/84 to-[#040914]/70" />

          <div className="relative z-10 flex flex-col items-center justify-between gap-6 px-7 py-16 text-center sm:px-14 lg:flex-row lg:text-left">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-[11px] font-semibold text-cyan-300">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                Ready to Explore
              </span>
              <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                Launch the URBANFLOW AI Workspace
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Inspect the live Foundation Hub, Design System tokens, interactive maps,
                and dual-theme dashboard shell right inside your browser.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <Link
                to="/dashboard"
                className="hero-cta-glow inline-flex h-12 items-center gap-2 rounded-full bg-cyan-400 px-7 text-sm font-bold text-slate-950 transition-all hover:bg-cyan-300"
              >
                Open Dashboard <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/design-system"
                className="inline-flex h-12 items-center rounded-full border border-white/20 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/18"
              >
                Design System
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
