import {
  Bell,
  Calendar,
  CheckCheck,
  ChevronDown,
  ChevronRight,
  Compass,
  Globe,
  Menu,
  Search,
  Settings,
  Shield,
  Sparkles,
  Trash2,
  User,
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ROUTE_META } from '@/data/navigation';
import { useAppContext } from '@/context/AppContext';
import {
  Avatar,
  Badge,
  Dropdown,
  DropdownDivider,
  DropdownItem,
  ThemeToggle,
} from '@/components/common';

export function Topbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const {
    setMobileMenuOpen,
    notifications,
    unreadCount,
    markNotificationRead,
    markAllNotificationsRead,
    clearNotifications,
    searchQuery,
    setSearchQuery,
    user,
    switchDemoRole,
  } = useAppContext();

  const meta = ROUTE_META[pathname] || {
    title: 'Workspace',
    section: 'URBANFLOW AI',
  };

  const todayLabel = new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date());

  return (
    <header
      className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-[var(--border-subtle)] px-4 sm:px-6 backdrop-blur-md"
      style={{ backgroundColor: 'var(--bg-topbar)' }}
    >
      {/* Left: Mobile toggle + Breadcrumb */}
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="h-4 w-4" />
        </button>

        <div className="flex min-w-0 items-center gap-1.5 text-xs sm:text-sm">
          <span
            className="hidden sm:inline truncate"
            style={{ color: 'var(--text-muted)' }}
          >
            {meta.section}
          </span>
          <ChevronRight
            className="hidden sm:inline h-3.5 w-3.5 shrink-0 opacity-60"
            style={{ color: 'var(--text-muted)' }}
          />
          <span
            className="truncate font-display font-bold"
            style={{ color: 'var(--text-primary)' }}
          >
            {meta.title}
          </span>
          <Badge tone="cyan" size="xs" dot className="hidden md:inline-flex ml-1.5">
            Demo Data
          </Badge>
        </div>
      </div>

      {/* Right: Search, Theme Toggle, Notifications, Profile */}
      <div className="flex items-center gap-2 sm:gap-2.5">
        <div className="relative hidden md:block">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2"
            style={{ color: 'var(--text-muted)' }}
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search zones, routes, modules..."
            aria-label="Search platform"
            className="h-9 w-52 lg:w-64 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface-subtle)] pl-8.5 pr-3 text-xs transition-all focus:w-72 focus:border-[var(--accent-primary)] focus:bg-[var(--bg-surface)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary-soft)]"
            style={{ color: 'var(--text-primary)' }}
          />
        </div>

        <div
          className="hidden xl:flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface-subtle)] px-3 text-[11px] font-medium"
          style={{ color: 'var(--text-secondary)' }}
        >
          <Calendar className="h-3.5 w-3.5" style={{ color: 'var(--accent-secondary)' }} />
          <span>{todayLabel}</span>
        </div>

        <ThemeToggle showLabel />

        {/* Notifications dropdown */}
        <Dropdown
          widthClass="w-80 sm:w-96"
          trigger={
            <button
              type="button"
              aria-label="Open notifications"
              className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface-subtle)] text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span
                  className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[9px] font-bold text-white"
                  style={{ backgroundColor: 'var(--accent-primary)' }}
                >
                  {unreadCount}
                </span>
              )}
            </button>
          }
        >
          {({ close }) => (
            <div className="p-1">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-3 py-2">
                <div className="flex items-center gap-2">
                  <span
                    className="font-display text-xs font-bold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Notifications
                  </span>
                  {unreadCount > 0 && (
                    <Badge tone="primary" size="xs">
                      {unreadCount} new
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={markAllNotificationsRead}
                    className="rounded p-1 text-[var(--text-muted)] hover:bg-[var(--bg-surface-subtle)] hover:text-[var(--text-primary)] cursor-pointer"
                    title="Mark all as read"
                    aria-label="Mark all notifications as read"
                  >
                    <CheckCheck className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={clearNotifications}
                    className="rounded p-1 text-[var(--text-muted)] hover:bg-[var(--status-danger-soft)] hover:text-[var(--status-danger)] cursor-pointer"
                    title="Clear all"
                    aria-label="Clear notifications"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="max-h-72 overflow-y-auto divide-y divide-[var(--border-subtle)]">
                {notifications.length === 0 ? (
                  <div className="py-8 text-center text-xs" style={{ color: 'var(--text-muted)' }}>
                    All caught up. No notifications right now.
                  </div>
                ) : (
                  notifications.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => markNotificationRead(item.id)}
                      className="flex w-full items-start gap-2.5 px-3 py-2.5 text-left transition-colors hover:bg-[var(--bg-surface-subtle)] cursor-pointer"
                    >
                      <span
                        className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-md"
                        style={{
                          backgroundColor:
                            item.category === 'ai'
                              ? 'var(--accent-secondary-soft)'
                              : 'var(--accent-primary-soft)',
                          color:
                            item.category === 'ai'
                              ? 'var(--accent-secondary)'
                              : 'var(--accent-primary)',
                        }}
                      >
                        <Sparkles className="h-3 w-3" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="truncate text-xs font-semibold"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {item.title}
                          </span>
                          {!item.read && (
                            <span
                              className="h-1.5 w-1.5 shrink-0 rounded-full"
                              style={{ backgroundColor: 'var(--accent-primary)' }}
                            />
                          )}
                        </div>
                        <p
                          className="mt-0.5 text-[11px] leading-snug"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {item.description}
                        </p>
                        <span
                          className="mt-1 block text-[10px]"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {item.time}
                        </span>
                      </div>
                    </button>
                  ))
                )}
              </div>

              <div className="border-t border-[var(--border-subtle)] px-2 pt-1.5">
                <Link
                  to="/notifications"
                  onClick={close}
                  className="block rounded-lg py-1.5 text-center text-xs font-semibold transition-colors hover:bg-[var(--bg-surface-subtle)]"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  View notifications center
                </Link>
              </div>
            </div>
          )}
        </Dropdown>

        {/* User profile dropdown */}
        <Dropdown
          widthClass="w-60"
          trigger={
            <button
              type="button"
              className="flex items-center gap-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface-subtle)] py-1 pl-1 pr-2 transition-colors hover:bg-[var(--bg-surface-hover)] cursor-pointer"
              aria-label="Open profile menu"
            >
              <Avatar name={user.name} size="sm" />
              <div className="hidden xl:flex flex-col text-left leading-tight">
                <span
                  className="text-xs font-semibold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {user.name}
                </span>
                <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
                  {user.role}
                </span>
              </div>
              <ChevronDown
                className="h-3.5 w-3.5 shrink-0"
                style={{ color: 'var(--text-muted)' }}
              />
            </button>
          }
        >
          {({ close }) => (
            <div>
              <div className="px-3 py-2">
                <p
                  className="truncate text-xs font-bold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {user.name}
                </p>
                <p className="truncate text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  {user.email}
                </p>
              </div>
              <DropdownDivider />
              <DropdownItem
                icon={<User className="h-3.5 w-3.5" />}
                onClick={() => {
                  navigate('/profile');
                  close();
                }}
              >
                Profile
              </DropdownItem>
              <DropdownItem
                icon={<Globe className="h-3.5 w-3.5" />}
                onClick={() => {
                  navigate('/');
                  close();
                }}
              >
                Public Website
              </DropdownItem>
              <DropdownItem
                icon={<Compass className="h-3.5 w-3.5" />}
                onClick={() => {
                  navigate('/design-system');
                  close();
                }}
              >
                Design System
              </DropdownItem>
              <DropdownItem
                icon={<Settings className="h-3.5 w-3.5" />}
                onClick={() => {
                  navigate('/settings');
                  close();
                }}
              >
                Settings
              </DropdownItem>
              <DropdownDivider />
              <p
                className="px-3 py-1 text-[10px] font-bold tracking-wider uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                Demo Role Preview
              </p>
              {['Platform Architect', 'Passenger View', 'Driver View'].map((role) => (
                <DropdownItem
                  key={role}
                  icon={<Shield className="h-3.5 w-3.5" />}
                  onClick={() => {
                    switchDemoRole(role);
                    close();
                  }}
                >
                  <span className={user.role === role ? 'font-bold text-[var(--accent-primary)]' : ''}>
                    {role}
                  </span>
                </DropdownItem>
              ))}
            </div>
          )}
        </Dropdown>
      </div>
    </header>
  );
}
