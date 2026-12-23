import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Car,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Phone,
  User,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import cityGridImg from '@/assets/smart-city-grid.jpg';
import { Badge, Button, Input, ThemeToggle } from '@/components/common';

const ACCOUNT_TYPES = [
  { id: 'Passenger', icon: User, desc: 'Book & track rides' },
  { id: 'Driver', icon: Car, desc: 'Accept & manage trips' },
];

export function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'Passenger',
    terms: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Full name is required.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 10) {
      nextErrors.phone = 'Enter a valid 10-digit phone number.';
    }
    if (!form.password || form.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }
    if (form.confirmPassword !== form.password) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }
    if (!form.terms) {
      nextErrors.terms = 'Please accept the demo terms to continue.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
    }, 500);
  };

  return (
    <div
      className="flex min-h-screen w-full"
      style={{ backgroundColor: 'var(--bg-app)', color: 'var(--text-primary)' }}
    >
      {/* Left visual panel */}
      <div className="relative hidden lg:flex lg:w-[50%] flex-col justify-between overflow-hidden p-10">
        <img
          src={cityGridImg}
          alt="Aerial night smart city grid illuminated with cyan and blue arteries"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#040812] via-[#040812]/55 to-[#040812]/45" />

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
          <h1 className="font-display text-3xl font-extrabold leading-tight text-white xl:text-4xl">
            Step into the future of{' '}
            <span className="text-cyan-400">intelligent transit.</span>
          </h1>
          <p className="text-sm leading-relaxed text-slate-300">
            Create a local demo profile to explore passenger booking, driver dispatch
            simulation, and AI analytics modules across Light and Dark themes.
          </p>
        </div>
      </div>

      {/* Right form column */}
      <div className="relative flex flex-1 flex-col justify-between p-6 sm:p-8 bg-urban-grid">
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
          className="mx-auto my-6 w-full max-w-md rounded-2xl surface-elevated p-6 sm:p-8"
        >
          {success ? (
            <div className="py-8 text-center space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--status-success-soft)] text-[var(--status-success)]">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h2
                className="font-display text-2xl font-extrabold"
                style={{ color: 'var(--text-primary)' }}
              >
                Account Created (Demo)
              </h2>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                Welcome, <strong>{form.name}</strong>! Your local <strong>{form.role}</strong>{' '}
                demo profile is ready to explore URBANFLOW AI.
              </p>
              <div className="flex flex-col gap-2.5 pt-2">
                <Button
                  size="lg"
                  onClick={() =>
                    navigate(form.role === 'Driver' ? '/driver/dashboard' : '/passenger/book')
                  }
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Open {form.role} Experience
                </Button>
                <Button variant="outline" onClick={() => navigate('/dashboard')}>
                  Go to Main Dashboard
                </Button>
              </div>
            </div>
          ) : (
            <>
              <div className="mb-5">
                <Badge tone="cyan" size="xs" dot className="mb-2.5">
                  Demo Registration
                </Badge>
                <h2
                  className="font-display text-2xl font-extrabold tracking-tight"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Create Account
                </h2>
                <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
                  Join URBANFLOW AI and explore smarter urban mobility.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
                <Input
                  label="Full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g., Aarav Sharma"
                  leftIcon={<User className="h-4 w-4" />}
                  error={errors.name}
                />

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <Input
                    label="Email address"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@domain.com"
                    leftIcon={<Mail className="h-4 w-4" />}
                    error={errors.email}
                  />
                  <Input
                    label="Phone number"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    leftIcon={<Phone className="h-4 w-4" />}
                    error={errors.phone}
                  />
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <Input
                    label="Password"
                    type={showPassword ? 'text' : 'password'}
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    placeholder="Min 6 chars"
                    leftIcon={<Lock className="h-4 w-4" />}
                    error={errors.password}
                    rightIcon={
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                      </button>
                    }
                  />
                  <Input
                    label="Confirm password"
                    type={showPassword ? 'text' : 'password'}
                    value={form.confirmPassword}
                    onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                    placeholder="Repeat password"
                    leftIcon={<Lock className="h-4 w-4" />}
                    error={errors.confirmPassword}
                  />
                </div>

                <div className="space-y-1.5">
                  <span
                    className="text-xs font-semibold tracking-wide"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Account type
                  </span>
                  <div className="grid grid-cols-2 gap-2.5">
                    {ACCOUNT_TYPES.map((type) => {
                      const Icon = type.icon;
                      const selected = form.role === type.id;
                      return (
                        <button
                          key={type.id}
                          type="button"
                          onClick={() => setForm({ ...form, role: type.id })}
                          className={`flex items-center gap-2.5 rounded-xl border p-3 text-left transition-all cursor-pointer ${
                            selected
                              ? 'border-[var(--accent-secondary)] bg-[var(--accent-secondary-soft)]'
                              : 'border-[var(--border-default)] bg-[var(--bg-surface-subtle)] hover:border-[var(--border-strong)]'
                          }`}
                        >
                          <Icon
                            className="h-4 w-4 shrink-0"
                            style={{
                              color: selected ? 'var(--accent-secondary)' : 'var(--text-muted)',
                            }}
                          />
                          <div>
                            <p
                              className="text-xs font-bold"
                              style={{ color: 'var(--text-primary)' }}
                            >
                              {type.id}
                            </p>
                            <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
                              {type.desc}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="inline-flex items-start gap-2 text-xs cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={form.terms}
                      onChange={(e) => setForm({ ...form, terms: e.target.checked })}
                      className="mt-0.5 h-3.5 w-3.5 rounded accent-cyan-500"
                    />
                    <span style={{ color: 'var(--text-secondary)' }}>
                      I agree to the{' '}
                      <span className="font-semibold text-[var(--accent-secondary)]">
                        Terms of Service
                      </span>{' '}
                      and{' '}
                      <span className="font-semibold text-[var(--accent-secondary)]">
                        Privacy Policy
                      </span>{' '}
                      (demo mode).
                    </span>
                  </label>
                  {errors.terms && (
                    <p className="mt-1 text-xs font-medium" style={{ color: 'var(--status-danger)' }}>
                      {errors.terms}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  size="lg"
                  loading={submitting}
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Register Account
                </Button>
              </form>

              <p
                className="mt-5 text-center text-xs"
                style={{ color: 'var(--text-secondary)' }}
              >
                Already have an account?{' '}
                <Link
                  to="/login"
                  className="font-semibold hover:underline"
                  style={{ color: 'var(--accent-secondary)' }}
                >
                  Sign in
                </Link>
              </p>
            </>
          )}
        </motion.div>

        <p className="text-center text-[11px]" style={{ color: 'var(--text-muted)' }}>
          Local frontend validation only. No data is sent to a backend server.
        </p>
      </div>
    </div>
  );
}
