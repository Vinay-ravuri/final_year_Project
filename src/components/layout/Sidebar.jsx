import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, PanelLeftClose, PanelLeftOpen, Sparkles, X } from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';
import { NAVIGATION_GROUPS } from '@/data/navigation';
import { useAppContext } from '@/context/AppContext';
import { cn } from '@/utils/cn';
import { Logo } from '@/components/common';

function SidebarContent({ collapsed = false, onNavigate, showCloseButton = false }) {
  const { pathname } = useLocation();
  const { toggleSidebar, setMobileMenuOpen } = useAppContext();

  return (
    <div className="flex h-full flex-col">
      {/* Brand header */}
      <div
        className={cn(
          'flex h-16 shrink-0 items-center border-b border-[var(--border-subtle)] px-4',
          collapsed ? 'justify-center px-2' : 'justify-between'
        )}
      >
        <NavLink
          to="/dashboard"
          onClick={onNavigate}
          className="focus:outline-none"
          aria-label="URBANFLOW AI Home"
        >
          <Logo collapsed={collapsed} />
        </NavLink>

        {showCloseButton && (
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-surface-subtle)] hover:text-[var(--text-primary)] cursor-pointer lg:hidden"
            aria-label="Close navigation menu"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Navigation groups */}
      <nav
        aria-label="Primary Sidebar Navigation"
        className="flex-1 overflow-y-auto px-3 py-4 space-y-5"
      >
        {NAVIGATION_GROUPS.map((group) => (
          <div key={group.id}>
            {!collapsed && (
              <p
                className="mb-1.5 px-2.5 text-[10px] font-bold tracking-widest uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                {group.label}
              </p>
            )}
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive =
                  pathname === item.path ||
                  (item.path !== '/dashboard' && pathname.startsWith(item.path));

                return (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      onClick={onNavigate}
                      title={collapsed ? item.label : undefined}
                      className={cn(
                        'group relative flex items-center gap-3 rounded-lg px-2.5 py-2 text-[13px] font-medium transition-all duration-150',
                        collapsed && 'justify-center px-2',
                        isActive
                          ? 'text-[var(--accent-primary)] bg-[var(--accent-primary-soft)]'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-subtle)] hover:text-[var(--text-primary)]'
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="sidebar-active-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-full"
                          style={{ backgroundColor: 'var(--accent-primary)' }}
                        />
                      )}

                      <Icon
                        className={cn(
                          'h-4 w-4 shrink-0 transition-transform duration-150 group-hover:scale-105',
                          isActive ? 'text-[var(--accent-primary)]' : 'opacity-80'
                        )}
                      />

                      {!collapsed && (
                        <>
                          <span className="flex-1 truncate">{item.label}</span>
                          {item.badge && (
                            <span
                              className={cn(
                                'rounded px-1.5 py-0.5 text-[9px] font-bold tracking-wide uppercase',
                                item.badge === 'AI'
                                  ? 'bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]'
                                  : 'bg-[var(--bg-surface-subtle)] text-[var(--text-muted)]'
                              )}
                            >
                              {item.badge}
                            </span>
                          )}
                        </>
                      )}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Bottom status / collapse control */}
      <div className="shrink-0 border-t border-[var(--border-subtle)] p-3 space-y-2">
        {!collapsed && (
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)]/70 p-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className="flex h-6 w-6 items-center justify-center rounded-md"
                  style={{
                    backgroundColor: 'var(--accent-secondary-soft)',
                    color: 'var(--accent-secondary)',
                  }}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                </span>
                <span
                  className="text-xs font-semibold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Demo Mode Live
                </span>
              </div>
              <NavLink
                to="/"
                onClick={onNavigate}
                className="inline-flex items-center gap-0.5 text-[10px] font-bold hover:underline"
                style={{ color: 'var(--accent-secondary)' }}
              >
                Site <ArrowUpRight className="h-3 w-3" />
              </NavLink>
            </div>
            <p className="mt-1.5 text-[11px] leading-snug" style={{ color: 'var(--text-muted)' }}>
              All frontend modules active with local demo data.
            </p>
          </div>
        )}

        <button
          type="button"
          onClick={toggleSidebar}
          className={cn(
            'hidden lg:flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-surface-subtle)] hover:text-[var(--text-primary)] cursor-pointer',
            collapsed && 'justify-center px-0'
          )}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? (
            <PanelLeftOpen className="h-4 w-4" />
          ) : (
            <>
              <PanelLeftClose className="h-4 w-4" />
              <span>Collapse sidebar</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export function Sidebar() {
  const { sidebarCollapsed, mobileMenuOpen, setMobileMenuOpen } = useAppContext();

  return (
    <>
      {/* Desktop collapsible sidebar */}
      <aside
        className={cn(
          'hidden lg:flex lg:flex-col lg:shrink-0 border-r border-[var(--border-subtle)] transition-[width] duration-200 ease-out sticky top-0 h-screen z-30',
          sidebarCollapsed ? 'lg:w-[76px]' : 'lg:w-[264px]'
        )}
        style={{ backgroundColor: 'var(--bg-sidebar)' }}
      >
        <SidebarContent collapsed={sidebarCollapsed} />
      </aside>

      {/* Mobile slide-over drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex h-full w-[276px] max-w-[85vw] flex-col border-r border-[var(--border-subtle)] shadow-2xl"
              style={{ backgroundColor: 'var(--bg-sidebar)' }}
            >
              <SidebarContent
                collapsed={false}
                showCloseButton
                onNavigate={() => setMobileMenuOpen(false)}
              />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
