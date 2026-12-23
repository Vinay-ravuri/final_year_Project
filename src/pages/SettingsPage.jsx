import { useState } from 'react';
import { Bell, CheckCircle2, Lock, Palette, Server } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  PageHeader,
} from '@/components/common';
import { useTheme } from '@/hooks/useTheme';
import { API_BASE_URL, USE_MOCK_DATA } from '@/services/api/apiClient';

export function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [notifPrefs, setNotifPrefs] = useState({
    bookingAlerts: true,
    demandSpikes: true,
    driverUpdates: true,
    weeklyReport: false,
  });
  const [saved, setSaved] = useState(false);

  const togglePref = (key) => {
    setNotifPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        subtitle="Appearance, notification preferences, API mode status, and security UI."
        breadcrumbs={[{ label: 'Workspace', to: '/dashboard' }, { label: 'Settings' }]}
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Theme preferences */}
        <Card>
          <CardHeader>
            <div>
              <CardTitle className="flex items-center gap-2">
                <Palette className="h-4 w-4" style={{ color: 'var(--accent-secondary)' }} />
                Appearance &amp; Theme
              </CardTitle>
              <CardDescription>Persists across refreshes via localStorage</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            {[
              { id: 'dark', label: 'Dark Mode', desc: 'Midnight navy & cyan accents' },
              { id: 'light', label: 'Light Mode', desc: 'Crisp white & cool grey' },
            ].map((mode) => {
              const selected = theme === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setTheme(mode.id)}
                  className={`rounded-xl border p-4 text-left transition-all cursor-pointer ${
                    selected
                      ? 'border-[var(--accent-secondary)] bg-[var(--accent-secondary-soft)]'
                      : 'border-[var(--border-default)] bg-[var(--bg-surface-subtle)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                    {mode.label}
                  </p>
                  <p className="mt-1 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {mode.desc}
                  </p>
                </button>
              );
            })}
          </CardContent>
        </Card>

        {/* Backend mode status */}
        <Card>
          <CardHeader>
            <div>
              <CardTitle className="flex items-center gap-2">
                <Server className="h-4 w-4" style={{ color: 'var(--accent-secondary)' }} />
                API Integration Status
              </CardTitle>
              <CardDescription>Configured in .env for future FastAPI connection</CardDescription>
            </div>
            <Badge tone={USE_MOCK_DATA ? 'warning' : 'success'} size="xs">
              {USE_MOCK_DATA ? 'Mock Mode' : 'Live API'}
            </Badge>
          </CardHeader>
          <CardContent className="space-y-3 text-xs">
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)]/65 p-3.5 space-y-1.5">
              <p style={{ color: 'var(--text-muted)' }}>API Base URL</p>
              <code className="font-mono font-semibold" style={{ color: 'var(--accent-secondary)' }}>
                {API_BASE_URL}
              </code>
            </div>
            <p style={{ color: 'var(--text-secondary)' }}>
              Frontend services remain cleanly separated in <code>src/services/</code> so real
              FastAPI endpoints can replace mock responses with zero UI rewrite.
            </p>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <div>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-4 w-4" style={{ color: 'var(--accent-secondary)' }} />
                Notification Preferences
              </CardTitle>
              <CardDescription>Toggle local demo alert categories</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { key: 'bookingAlerts', label: 'Booking confirmations & updates' },
              { key: 'demandSpikes', label: 'High demand zone advisories' },
              { key: 'driverUpdates', label: 'Driver dispatch & trip status' },
              { key: 'weeklyReport', label: 'Weekly analytics summary digest' },
            ].map((item) => (
              <label
                key={item.key}
                className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)]/50 px-3.5 py-2.5 text-xs cursor-pointer"
              >
                <span style={{ color: 'var(--text-primary)' }}>{item.label}</span>
                <input
                  type="checkbox"
                  checked={notifPrefs[item.key]}
                  onChange={() => togglePref(item.key)}
                  className="h-4 w-4 accent-cyan-500"
                />
              </label>
            ))}
          </CardContent>
        </Card>

        {/* Password UI placeholder */}
        <Card>
          <CardHeader>
            <div>
              <CardTitle className="flex items-center gap-2">
                <Lock className="h-4 w-4" style={{ color: 'var(--accent-secondary)' }} />
                Security (UI Preview)
              </CardTitle>
              <CardDescription>Real account security requires backend auth</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <Input label="Current Password" type="password" placeholder="••••••••" />
            <Input label="New Password" type="password" placeholder="Minimum 6 characters" />
            <div className="flex items-center justify-between pt-2">
              {saved ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-500">
                  <CheckCircle2 className="h-4 w-4" /> Preferences saved locally
                </span>
              ) : (
                <span />
              )}
              <Button onClick={handleSave}>Save Settings</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
