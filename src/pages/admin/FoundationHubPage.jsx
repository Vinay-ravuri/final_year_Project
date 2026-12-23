import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  Car,
  CheckCircle2,
  Clock,
  Compass,
  Layers,
  MapPin,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import heroNight from '@/assets/urban-mobility-hero.jpg';
import heroLight from '@/assets/urban-mobility-light.jpg';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  LoadingState,
  StatCard,
} from '@/components/common';
import { UrbanAreaChart } from '@/components/charts';
import { UrbanMapPreview } from '@/components/maps';
import { useTheme } from '@/hooks/useTheme';
import { foundationRoadmap } from '@/data/mockFoundation';
import { mockService } from '@/services/mock';

const KPI_ICONS = [Activity, Car, Zap, Clock];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.26, ease: [0.22, 1, 0.36, 1] } },
};

export function FoundationHubPage() {
  const { isDark } = useTheme();
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    mockService.getFoundationSummary().then((response) => {
      if (active) {
        setSummary(response.data);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Hero section */}
      <motion.section
        variants={itemVariants}
        className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] shadow-[var(--shadow-md)] min-h-[260px] flex items-center"
      >
        <img
          src={isDark ? heroNight : heroLight}
          alt={
            isDark
              ? 'Aerial night view of a modern urban highway interchange representing URBANFLOW AI'
              : 'Daytime aerial view of a modern smart city transit corridor representing URBANFLOW AI'
          }
          className="absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-300"
        />
        <div
          className="absolute inset-0 transition-all duration-300"
          style={{ background: 'var(--hero-overlay)' }}
        />

        <div className="relative z-10 w-full max-w-2xl px-6 py-8 sm:px-9 sm:py-10">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <Badge tone="cyan" dot>
              Foundation Verified
            </Badge>
            <Badge tone={isDark ? 'primary' : 'neutral'}>
              {isDark ? 'Dark Theme Active' : 'Light Theme Active'}
            </Badge>
          </div>

          <h1
            className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-[34px] lg:leading-[1.15]"
            style={{ color: 'var(--text-primary)' }}
          >
            URBANFLOW AI Platform Foundation
          </h1>

          <p
            className="mt-2.5 max-w-xl text-sm leading-relaxed sm:text-[15px]"
            style={{ color: 'var(--text-secondary)' }}
          >
            Core architecture, dual-theme design tokens, responsive navigation shell,
            charts, geospatial map engine, and reusable SaaS components — ready for
            future FastAPI and ML model integration.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <Link to="/design-system">
              <Button leftIcon={<Compass className="h-4 w-4" />}>
                Explore Design System
              </Button>
            </Link>
            <Link to="/analytics/demand">
              <Button
                variant="outline"
                rightIcon={<ArrowRight className="h-4 w-4" />}
                className="bg-[var(--bg-surface)]/80 backdrop-blur-sm"
              >
                Module Roadmap
              </Button>
            </Link>
          </div>
        </div>
      </motion.section>

      {/* KPI Preview Row */}
      <motion.section variants={itemVariants}>
        {loading ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[0, 1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="h-32 animate-pulse rounded-xl surface-card"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {summary.kpis.map((item, idx) => {
              const Icon = KPI_ICONS[idx % KPI_ICONS.length];
              return (
                <StatCard
                  key={item.id}
                  label={item.label}
                  value={item.value}
                  delta={item.delta}
                  trend={item.trend}
                  helper={item.helper}
                  icon={<Icon className="h-4 w-4" />}
                />
              );
            })}
          </div>
        )}
      </motion.section>

      {/* Chart + Map Preview Grid */}
      <motion.section
        variants={itemVariants}
        className="grid grid-cols-1 gap-5 xl:grid-cols-12"
      >
        <Card className="xl:col-span-7 flex flex-col">
          <CardHeader>
            <div>
              <CardTitle>Demand Curve Preview (Recharts)</CardTitle>
              <CardDescription>
                Theme-aware visualization using simulated hourly sample values
              </CardDescription>
            </div>
            <Badge tone="cyan" size="xs">
              Demo Data
            </Badge>
          </CardHeader>
          <CardContent className="flex-1">
            {loading ? (
              <LoadingState variant="skeleton" rows={3} />
            ) : (
              <UrbanAreaChart
                data={summary.hourlyDemand}
                xKey="hour"
                primaryKey="rides"
                primaryName="Sample Rides"
                secondaryKey="baseline"
                secondaryName="Baseline"
                height={275}
              />
            )}
          </CardContent>
        </Card>

        <Card className="xl:col-span-5 flex flex-col">
          <CardHeader>
            <div>
              <CardTitle>Geospatial Layer (Leaflet + OSM)</CardTitle>
              <CardDescription>
                Adaptive light/dark map tiles with zone overlays
              </CardDescription>
            </div>
            <Badge tone="teal" size="xs" dot>
              Simulated
            </Badge>
          </CardHeader>
          <CardContent className="flex-1">
            {loading ? (
              <LoadingState label="Preparing map engine..." />
            ) : (
              <UrbanMapPreview zones={summary.zones} height="275px" />
            )}
          </CardContent>
        </Card>
      </motion.section>

      {/* Architecture Readiness + Build Roadmap */}
      <motion.section
        variants={itemVariants}
        className="grid grid-cols-1 gap-5 lg:grid-cols-12"
      >
        <Card className="lg:col-span-7">
          <CardHeader>
            <div>
              <CardTitle>Incremental Build Roadmap</CardTitle>
              <CardDescription>
                Step-by-step frontend delivery before backend &amp; ML integration
              </CardDescription>
            </div>
            <Badge tone="primary" size="xs">
              1 / 7 Complete
            </Badge>
          </CardHeader>
          <CardContent className="divide-y divide-[var(--border-subtle)] p-0">
            {foundationRoadmap.map((step) => (
              <div
                key={step.phase}
                className="flex items-start gap-3.5 px-5 py-3.5 transition-colors hover:bg-[var(--bg-surface-subtle)]/50"
              >
                <div
                  className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg"
                  style={{
                    backgroundColor:
                      step.status === 'completed'
                        ? 'var(--status-success-soft)'
                        : step.status === 'next'
                          ? 'var(--accent-primary-soft)'
                          : 'var(--bg-surface-subtle)',
                    color:
                      step.status === 'completed'
                        ? 'var(--status-success)'
                        : step.status === 'next'
                          ? 'var(--accent-primary)'
                          : 'var(--text-muted)',
                  }}
                >
                  {step.status === 'completed' ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    <Layers className="h-3.5 w-3.5" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="text-[11px] font-bold uppercase tracking-wider"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {step.phase}
                    </span>
                    <span
                      className="font-display text-sm font-bold"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {step.title}
                    </span>
                    {step.status === 'completed' && (
                      <Badge tone="success" size="xs">
                        Done
                      </Badge>
                    )}
                    {step.status === 'next' && (
                      <Badge tone="primary" size="xs">
                        Up Next
                      </Badge>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="lg:col-span-5" variant="ai">
          <CardHeader>
            <div>
              <CardTitle>Architecture Checklist</CardTitle>
              <CardDescription>Verified foundation standards</CardDescription>
            </div>
            <Sparkles className="h-4 w-4" style={{ color: 'var(--accent-secondary)' }} />
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              {
                icon: ShieldCheck,
                title: 'JavaScript + React 19 + Vite',
                detail: 'Strictly JS modules with @/ path alias and Tailwind CSS v4.',
              },
              {
                icon: Compass,
                title: 'Dual Light / Dark Token Engine',
                detail: 'CSS variables persisted to localStorage with system detection.',
              },
              {
                icon: MapPin,
                title: 'Adaptive Charts & Maps',
                detail: 'Recharts and React Leaflet restyle dynamically on theme switch.',
              },
              {
                icon: Layers,
                title: 'Decoupled FastAPI Service Layer',
                detail: 'src/services/api isolated cleanly from src/services/mock.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)]/55 p-3"
                >
                  <div
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                    style={{
                      backgroundColor: 'var(--accent-secondary-soft)',
                      color: 'var(--accent-secondary)',
                    }}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p
                      className="text-xs font-bold"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {item.title}
                    </p>
                    <p
                      className="mt-0.5 text-[11px]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </motion.section>
    </motion.div>
  );
}
