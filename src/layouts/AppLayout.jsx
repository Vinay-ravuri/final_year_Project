import { motion } from 'framer-motion';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar, Topbar } from '@/components/layout';

export function AppLayout() {
  const { pathname } = useLocation();

  return (
    <div
      className="flex min-h-screen w-full overflow-x-clip"
      style={{ backgroundColor: 'var(--bg-app)', color: 'var(--text-primary)' }}
    >
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar />

        <main className="relative flex-1 px-4 py-6 sm:px-6 lg:px-8 ambient-app-mesh">
          <div className="mx-auto w-full max-w-[1440px]">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <Outlet />
            </motion.div>
          </div>
        </main>

        <footer className="border-t border-[var(--border-subtle)] px-4 py-4 text-xs sm:px-6 lg:px-8">
          <div
            className="mx-auto flex w-full max-w-[1440px] flex-col gap-1 sm:flex-row sm:items-center sm:justify-between"
            style={{ color: 'var(--text-muted)' }}
          >
            <span>
              <strong style={{ color: 'var(--text-secondary)' }}>URBANFLOW AI</strong> — Intelligent Urban Mobility Platform
            </span>
            <span>Simulated demo data only · Backend FastAPI &amp; ML integration pending</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
