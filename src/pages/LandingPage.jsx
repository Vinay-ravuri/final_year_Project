import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import landingHeroNight from '@/assets/landing-hero-night.jpg';
import { HERO_FLOATING_STATS } from '@/data/landingData';
import { LandingNavbar } from '@/components/landing/LandingNavbar';
import { FeatureSpotlightGrid } from '@/components/landing/FeatureSpotlightGrid';
import { IntelligenceShowcase } from '@/components/landing/IntelligenceShowcase';
import { LivePreviewSection } from '@/components/landing/LivePreviewSection';
import { HowItWorksSection } from '@/components/landing/HowItWorksSection';
import { LandingFooter } from '@/components/landing/LandingFooter';

export function LandingPage() {
  return (
    <div
      className="min-h-screen w-full overflow-x-clip"
      style={{ backgroundColor: 'var(--bg-app)', color: 'var(--text-primary)' }}
    >
      <LandingNavbar />

      {/* Full-viewport cinematic hero (inspired by reference 1) */}
      <section className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#050914] pt-24">
        {/* Background photography */}
        <img
          src={landingHeroNight}
          alt="Futuristic autonomous electric sedan on a rain-slicked smart-city boulevard illuminated with cyan lights"
          className="absolute inset-0 h-full w-full object-cover object-center scale-[1.01]"
        />

        {/* Multi-layer precision cinematic vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 72% 62% at 50% 48%, rgba(4,8,18,0.38) 0%, rgba(4,8,18,0.78) 64%, rgba(4,8,18,0.96) 100%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#040812]/72 via-transparent to-[#040812]" />

        {/* Subtle animated smart-city route arcs */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
          viewBox="0 0 1440 820"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M-60 660 C 260 440, 520 560, 720 420 C 920 280, 1180 390, 1500 220"
            stroke="url(#heroArcGrad1)"
            strokeWidth="1.5"
            className="animate-route-dash"
          />
          <path
            d="M-40 520 C 300 320, 620 480, 920 340 C 1180 220, 1340 280, 1500 180"
            stroke="url(#heroArcGrad2)"
            strokeWidth="1"
            className="animate-route-dash"
            style={{ animationDuration: '7.5s' }}
          />
          <defs>
            <linearGradient id="heroArcGrad1" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(34,211,238,0)" />
              <stop offset="45%" stopColor="rgba(34,211,238,0.75)" />
              <stop offset="100%" stopColor="rgba(59,130,246,0)" />
            </linearGradient>
            <linearGradient id="heroArcGrad2" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(59,130,246,0)" />
              <stop offset="55%" stopColor="rgba(45,212,191,0.55)" />
              <stop offset="100%" stopColor="rgba(34,211,238,0)" />
            </linearGradient>
          </defs>
        </svg>

        {/* Restrained floating AI telemetry cards (desktop only) */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="hidden xl:block absolute left-10 top-[39%] z-10 w-56 rounded-2xl border border-white/14 bg-[#070f20]/74 p-4 backdrop-blur-xl shadow-2xl"
        >
          <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-cyan-300">
            <span>Demand Index</span>
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
          </div>
          <p className="mt-1.5 font-display text-xl font-extrabold text-white tabular-nums">
            +18.4%
          </p>
          <p className="text-[11px] text-slate-400">Peak Corridor · Demo</p>
          <svg viewBox="0 0 180 34" className="mt-2.5 h-8 w-full" fill="none" aria-hidden="true">
            <path
              d="M2 28 C 28 26, 40 16, 62 19 C 86 22, 104 8, 128 11 C 148 13, 162 4, 178 6"
              stroke="#22d3ee"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="hidden xl:block absolute right-10 top-[44%] z-10 w-56 rounded-2xl border border-white/14 bg-[#070f20]/74 p-4 backdrop-blur-xl shadow-2xl"
        >
          <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-teal-300">
            <span>Weighted Match</span>
            <span className="text-slate-400">Rule</span>
          </div>
          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="font-display text-xl font-extrabold text-white tabular-nums">0.94</span>
            <span className="text-[11px] font-semibold text-teal-300">Score</span>
          </div>
          <p className="mt-0.5 text-[11px] text-slate-400">ETA 3.6 min · Demo Rank #1</p>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-[94%] rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
          </div>
        </motion.div>

        {/* Centered Hero Content */}
        <div className="relative z-10 mx-auto flex flex-1 max-w-5xl flex-col items-center justify-center px-5 pb-12 pt-16 text-center sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-1.5 text-[11px] font-semibold tracking-wide text-slate-200 backdrop-blur-md"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
            AI-Powered Intelligent Urban Mobility
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-[66px] lg:leading-[1.08]"
          >
            Smarter Mobility.
            <span className="block bg-gradient-to-r from-cyan-300 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Intelligent Decisions.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-[17px]"
          >
            A next-generation ride management platform unifying zone demand prediction,
            transparent dynamic pricing, weighted driver matching, and real-time fleet
            intelligence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
          >
            <Link
              to="/dashboard"
              className="hero-cta-glow inline-flex h-12 items-center gap-2 rounded-full bg-cyan-400 px-7 text-sm font-bold text-slate-950 transition-all hover:bg-cyan-300 active:scale-[0.98]"
            >
              Explore Platform <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/register"
              className="inline-flex h-12 items-center rounded-full border border-white/20 bg-[#0b1325]/65 px-7 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/15"
            >
              Get Started
            </Link>
          </motion.div>
        </div>

        {/* Bottom floating stats strip */}
        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-8 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-2 gap-3 rounded-2xl border border-white/12 bg-[#060c19]/68 p-4 backdrop-blur-xl sm:grid-cols-4 sm:gap-4 sm:p-5"
          >
            {HERO_FLOATING_STATS.map((stat) => (
              <div
                key={stat.label}
                className="text-center sm:border-r sm:last:border-r-0 sm:border-white/10 px-2"
              >
                <p className="font-display text-lg font-extrabold text-white sm:text-xl tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-[11px] font-semibold text-cyan-300">
                  {stat.label}
                </p>
                <p className="text-[10px] text-slate-400">{stat.helper}</p>
              </div>
            ))}
          </motion.div>

          <div className="mt-5 flex justify-center">
            <a
              href="#platform"
              aria-label="Scroll to platform features"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white animate-bounce"
            >
              <ChevronDown className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Why Choose URBANFLOW AI? (3x2 spotlight cards) */}
      <FeatureSpotlightGrid />

      {/* Bespoke visual showcase rows */}
      <IntelligenceShowcase />

      {/* Interactive framed chart + map preview */}
      <LivePreviewSection />

      {/* How it works + Tech stack + Final CTA */}
      <HowItWorksSection />

      <LandingFooter />
    </div>
  );
}
