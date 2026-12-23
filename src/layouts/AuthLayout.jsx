import { Outlet } from 'react-router-dom';
import { Logo, ThemeToggle } from '@/components/common';

export function AuthLayout() {
  return (
    <div
      className="min-h-screen w-full flex flex-col bg-urban-grid"
      style={{ backgroundColor: 'var(--bg-app)', color: 'var(--text-primary)' }}
    >
      <header className="flex h-16 items-center justify-between border-b border-[var(--border-subtle)] px-6 backdrop-blur-md">
        <Logo />
        <ThemeToggle showLabel />
      </header>
      <main className="flex flex-1 items-center justify-center p-6">
        <Outlet />
      </main>
    </div>
  );
}
