import { useState } from 'react';
import { Bell, Mail, MapPin, Plus, Search, Sparkles } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
  ErrorState,
  Input,
  LoadingState,
  Modal,
  PageHeader,
  ThemeToggle,
} from '@/components/common';

const SWATCHES = [
  { label: 'App Background', varName: '--bg-app' },
  { label: 'Surface', varName: '--bg-surface' },
  { label: 'Subtle Surface', varName: '--bg-surface-subtle' },
  { label: 'Electric Blue', varName: '--accent-primary' },
  { label: 'Cyan AI', varName: '--accent-secondary' },
  { label: 'Teal Mobility', varName: '--accent-teal' },
  { label: 'Success', varName: '--status-success' },
  { label: 'Warning', varName: '--status-warning' },
];

export function DesignSystemPage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Design System"
        subtitle="Centralized tokens, typography scale, and reusable UI primitives for URBANFLOW AI."
        breadcrumbs={[{ label: 'Workspace', to: '/dashboard' }, { label: 'Design System' }]}
        badge={<Badge tone="cyan">Phase 1</Badge>}
        actions={<ThemeToggle showLabel />}
      />

      {/* Color tokens */}
      <Card>
        <CardHeader>
          <div>
            <CardTitle>Color Tokens (Live Theme)</CardTitle>
            <CardDescription>
              Toggle Light / Dark in the header to verify every surface and accent updates live
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {SWATCHES.map((swatch) => (
            <div key={swatch.varName} className="space-y-1.5">
              <div
                className="h-14 w-full rounded-xl border border-[var(--border-default)] shadow-xs"
                style={{ backgroundColor: `var(${swatch.varName})` }}
              />
              <p
                className="text-[11px] font-semibold leading-tight"
                style={{ color: 'var(--text-primary)' }}
              >
                {swatch.label}
              </p>
              <code
                className="block text-[10px]"
                style={{ color: 'var(--text-muted)' }}
              >
                {swatch.varName}
              </code>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Buttons & Badges */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Buttons &amp; Actions</CardTitle>
              <CardDescription>Variants, sizes, icons, and loading state</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <Button leftIcon={<Plus className="h-4 w-4" />}>Primary</Button>
              <Button variant="accent" leftIcon={<Sparkles className="h-4 w-4" />}>
                Accent
              </Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
              <Button loading>Processing</Button>
              <Button variant="outline" size="icon" aria-label="Notifications">
                <Bell className="h-4 w-4" />
              </Button>
              <Button variant="secondary" onClick={() => setModalOpen(true)}>
                Open Modal
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <CardTitle>Badges &amp; Status Indicators</CardTitle>
              <CardDescription>Semantic pills for zones, trips, and AI advisories</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="neutral">Neutral</Badge>
              <Badge tone="primary" dot>
                Active
              </Badge>
              <Badge tone="cyan" dot>
                AI Forecast
              </Badge>
              <Badge tone="teal" dot>
                Balanced Zone
              </Badge>
              <Badge tone="success" dot>
                Online
              </Badge>
              <Badge tone="warning" dot>
                Elevated Surge
              </Badge>
              <Badge tone="danger" dot>
                Peak Demand
              </Badge>
              <Badge tone="info">Simulated GPS</Badge>
            </div>

            <div className="border-t border-[var(--border-subtle)] pt-4 space-y-1">
              <p
                className="font-display text-2xl font-extrabold tracking-tight"
                style={{ color: 'var(--text-primary)' }}
              >
                Manrope Display Heading
              </p>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                Inter UI body copy with tabular numeric figures:{' '}
                <strong className="tabular-nums text-[var(--text-primary)]">
                  ₹1,48,920.50 · 14,820 rides · 1.35x
                </strong>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Form Inputs */}
      <Card>
        <CardHeader>
          <div>
            <CardTitle>Form Controls</CardTitle>
            <CardDescription>Accessible labels, leading icons, helper &amp; error states</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Input
            label="Pickup Location"
            placeholder="e.g., MG Road Metro Station"
            leftIcon={<MapPin className="h-4 w-4" />}
            helperText="Autocomplete will connect in Phase 4"
          />
          <Input
            label="Search Corridor"
            placeholder="Search zones or drivers..."
            leftIcon={<Search className="h-4 w-4" />}
          />
          <Input
            label="Email Address"
            defaultValue="invalid-email"
            leftIcon={<Mail className="h-4 w-4" />}
            error="Please enter a valid email address."
          />
        </CardContent>
      </Card>

      {/* States */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <LoadingState label="Loading demand forecast..." />
        <EmptyState
          title="No saved rides yet"
          description="Demo bookings created in the Passenger module will appear in this list."
          action={<Button size="sm">Preview Booking</Button>}
        />
        <ErrorState
          title="Connection paused"
          message="Backend FastAPI server is not connected yet. Demo mode stays active."
          onRetry={() => setModalOpen(true)}
        />
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="URBANFLOW AI — Modal Primitive"
        description="Keyboard accessible (Escape to close) with Framer Motion transitions."
        footer={
          <>
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setModalOpen(false)}>Confirm Action</Button>
          </>
        }
      >
        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          This reusable modal adapts cleanly to both Light and Dark themes using centralized
          CSS variables. It will be reused for ride booking confirmation, driver dispatch
          details, and settings dialogs across upcoming phases.
        </p>
      </Modal>
    </div>
  );
}
