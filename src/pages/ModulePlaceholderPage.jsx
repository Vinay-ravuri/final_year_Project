import { ArrowLeft, Compass, Layers } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { ROUTE_META } from '@/data/navigation';
import { Badge, Button, Card, CardContent, PageHeader } from '@/components/common';

export function ModulePlaceholderPage() {
  const { pathname } = useLocation();
  const meta = ROUTE_META[pathname] || {
    title: 'Module Workspace',
    section: 'URBANFLOW AI',
    subtitle: 'This route is registered inside the application shell and ready for implementation.',
    icon: Layers,
    plannedPhase: 'Upcoming Phase',
  };
  const Icon = meta.icon || Layers;

  return (
    <div className="space-y-6">
      <PageHeader
        title={meta.title}
        subtitle={meta.subtitle}
        breadcrumbs={[{ label: meta.section, to: '/dashboard' }, { label: meta.title }]}
        badge={<Badge tone="cyan">{meta.plannedPhase || 'Planned'}</Badge>}
      />

      <Card className="bg-urban-grid">
        <CardContent className="flex flex-col items-center justify-center py-16 px-6 text-center">
          <div
            className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)] shadow-sm"
            style={{ color: 'var(--accent-secondary)' }}
          >
            <Icon className="h-6 w-6" />
          </div>

          <h2
            className="font-display text-lg font-bold"
            style={{ color: 'var(--text-primary)' }}
          >
            Route Scaffolded &amp; Ready
          </h2>
          <p
            className="mt-1.5 max-w-md text-sm leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            Following the phased development plan, this module will be built cleanly on top
            of the established URBANFLOW AI design system without rewriting the foundation.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            <Link to="/dashboard">
              <Button variant="primary" leftIcon={<ArrowLeft className="h-4 w-4" />}>
                Back to Foundation Hub
              </Button>
            </Link>
            <Link to="/design-system">
              <Button variant="outline" leftIcon={<Compass className="h-4 w-4" />}>
                View Design System
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
