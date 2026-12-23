import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LANDING_NAV_LINKS } from '@/data/landingData';
import { ThemeToggle } from '@/components/common';
import { cn } from '@/utils/cn';

export function LandingNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'border-b border-white/10 bg-[#050914]/82 backdrop-blur-xl shadow-lg shadow-black/20'
          : 'bg-gradient-to-b from-[#050914]/75 to-transparent'
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link to="/" className="focus:outline-none">
          <div className="inline-flex items-center gap-2.5 select-none">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-sm"
              style={{
                background: 'linear-gradient(135deg, #2563eb 0%, #06b6d4 55%, #14b8a6 100%)',
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M4 16.5C4 13.5 6.8 11.5 10.5 11.5H14.5C17.2 11.5 19.5 9.6 19.5 6.8"
                  stroke="white"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M6 19L11 19"
                  stroke="rgba(255,255,255,0.75)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="19.5" cy="6.8" r="2.2" fill="white" />
                <circle cx="4" cy="16.5" r="2" fill="rgba(255,255,255,0.9)" />
              </svg>
            </div>
            <div className="flex items-center gap-1.5 leading-none">
              <span className="font-display text-[15px] font-extrabold tracking-tight text-white">
                URBANFLOW
              </span>
              <span className="rounded bg-cyan-400/15 px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-cyan-300 uppercase">
                AI
              </span>
            </div>
          </div>
        </Link>

        {/* Desktop links */}
        <nav aria-label="Primary website navigation" className="hidden lg:flex items-center gap-7">
          {LANDING_NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium text-slate-300 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right actions */}
        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle className="!bg-white/8 !border-white/15 !text-slate-200 hover:!bg-white/15" />
          <Link
            to="/login"
            className="text-[13px] font-medium text-slate-200 transition-colors hover:text-white px-2"
          >
            Sign In
          </Link>
          <Link
            to="/dashboard"
            className="hero-cta-glow inline-flex h-9 items-center rounded-full bg-cyan-400 px-4.5 text-xs font-bold text-slate-950 transition-all hover:bg-cyan-300 active:scale-[0.98]"
          >
            Open Platform
          </Link>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle className="!bg-white/8 !border-white/15 !text-slate-200" />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/8 text-white cursor-pointer"
            aria-label="Toggle website menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile menu drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-b border-white/10 bg-[#050914]/95 backdrop-blur-xl md:hidden"
          >
            <div className="space-y-1 px-5 py-4">
              {LANDING_NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-white/10"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-3 flex flex-col gap-2 border-t border-white/10 pt-3">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg border border-white/15 py-2.5 text-center text-sm font-semibold text-white"
                >
                  Sign In
                </Link>
                <Link
                  to="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-full bg-cyan-400 py-2.5 text-center text-sm font-bold text-slate-950"
                >
                  Open Platform
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
