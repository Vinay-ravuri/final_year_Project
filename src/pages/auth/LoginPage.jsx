import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Eye, EyeOff, Lock, Mail, ShieldCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import mobilityHubImg from '@/assets/mobility-ev-hub.jpg';
import { Badge, Button, Input, Modal, ThemeToggle } from '@/components/common';

export function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: 'vinay@urbanflow.demo',
    password: 'password123',
    remember: true,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!form.password || form.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      navigate('/dashboard');
    }, 450);
  };

  const handleReset = (event) => {
    event.preventDefault();
    if (!resetEmail.trim()) return;
    setResetSent(true);
  };

  return (
    <div
      className="flex min-h-screen w-full"
      style={{ backgroundColor: 'var(--bg-app)', color: 'var(--text-primary)' }}
    >
      {/* Left cinematic mobility visual */}
      <div className="relative hidden lg:flex lg:w-[54%] flex-col justify-between overflow-hidden p-10">
        <img
          src={mobilityHubImg}
          alt="Electric mobility SUV parked outside a glowing glass urban hub"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#040812] via-[#040812]/55 to-[#040812]/40" />

        <div className="relative z-10">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-xl text-white"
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
                <circle cx="19.5" cy="6.8" r="2.2" fill="white" />
                <circle cx="4" cy="16.5" r="2" fill="rgba(255,255,255,0.9)" />
              </svg>
            </div>
            <span className="font-display text-base font-extrabold text-white tracking-tight">
              URBANFLOW <span className="text-cyan-300">AI</span>
            </span>
          </Link>
        </div>

        <div className="relative z-10 max-w-lg space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-[11px] font-semibold text-cyan-200">
            <ShieldCheck className="h-3.5 w-3.5" />
            Intelligent Urban Mobility Command
          </span>
          <h1 className="font-display text-3xl font-extrabold leading-tight text-white xl:text-4xl">
            Smarter Mobility.{' '}
            <span className="text-cyan-400">Intelligent Decisions.</span>
          </h1>
          <p className="text-sm leading-relaxed text-slate-300">
            Access demand forecasting, transparent dynamic pricing, weighted driver
            matching, and passenger booking workflows inside one unified workspace.
          </p>
        </div>
      </div>

      {/* Right form column */}
      <div className="relative flex flex-1 flex-col justify-between p-6 sm:p-10 bg-urban-grid">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="text-xs font-semibold transition-colors hover:text-[var(--accent-secondary)]"
            style={{ color: 'var(--text-secondary)' }}
          >
            &larr; Back to website
          </Link>
          <ThemeToggle showLabel />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mx-auto w-full max-w-md rounded-2xl surface-elevated p-7 sm:p-9"
        >
          <div className="mb-6">
            <Badge tone="cyan" size="xs" dot className="mb-3">
              Demo Authentication
            </Badge>
            <h2
              className="font-display text-2xl font-extrabold tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              Welcome back
            </h2>
            <p className="mt-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
              Sign in to continue to your URBANFLOW AI workspace.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <Input
              label="Email address"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@domain.com"
              leftIcon={<Mail className="h-4 w-4" />}
              error={errors.email}
              autoComplete="email"
            />

            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="Enter password"
              leftIcon={<Lock className="h-4 w-4" />}
              error={errors.password}
              autoComplete="current-password"
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              }
            />

            <div className="flex items-center justify-between text-xs pt-0.5">
              <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={form.remember}
                  onChange={(e) => setForm({ ...form, remember: e.target.checked })}
                  className="h-3.5 w-3.5 rounded accent-cyan-500"
                />
                <span style={{ color: 'var(--text-secondary)' }}>Remember me</span>
              </label>

              <button
                type="button"
                onClick={() => {
                  setResetSent(false);
                  setResetEmail(form.email);
                  setForgotOpen(true);
                }}
                className="font-semibold hover:underline cursor-pointer"
                style={{ color: 'var(--accent-secondary)' }}
              >
                Forgot password?
              </button>
            </div>

            <Button
              type="submit"
              className="w-full mt-2"
              size="lg"
              loading={submitting}
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Login (Demo)
            </Button>
          </form>

          <p className="mt-6 text-center text-xs" style={{ color: 'var(--text-secondary)' }}>
            Don&apos;t have an account?{' '}
            <Link
              to="/register"
              className="font-semibold hover:underline"
              style={{ color: 'var(--accent-secondary)' }}
            >
              Register now
            </Link>
          </p>
        </motion.div>

        <p className="text-center text-[11px]" style={{ color: 'var(--text-muted)' }}>
          Frontend-only demo sign-in. Not production authentication.
        </p>
      </div>

      <Modal
        open={forgotOpen}
        onClose={() => setForgotOpen(false)}
        title="Reset Password (Demo)"
        description="Simulates a password reset request locally."
      >
        {resetSent ? (
          <div className="space-y-4 text-center py-4">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--status-success-soft)] text-[var(--status-success)]">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
              Demo reset instructions prepared for <strong>{resetEmail}</strong>.
            </p>
            <Button onClick={() => setForgotOpen(false)}>Done</Button>
          </div>
        ) : (
          <form onSubmit={handleReset} className="space-y-4">
            <Input
              label="Registered email"
              type="email"
              value={resetEmail}
              onChange={(e) => setResetEmail(e.target.value)}
              placeholder="you@domain.com"
              leftIcon={<Mail className="h-4 w-4" />}
              required
            />
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setForgotOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Send Reset Link</Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
