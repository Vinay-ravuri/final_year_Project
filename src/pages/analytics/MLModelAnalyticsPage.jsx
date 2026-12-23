import { Cpu, Database, FlaskConical, Info, Layers } from 'lucide-react';
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
  PageHeader,
} from '@/components/common';
import { getModelAnalyticsPlaceholders } from '@/services/analyticsService';

export function MLModelAnalyticsPage() {
  const { models, features, experiments, note } = getModelAnalyticsPlaceholders();

  return (
    <div className="space-y-6">
      <PageHeader
        title="ML Model Analytics & Research"
        subtitle="Structured evaluation dashboard awaiting real training runs via FastAPI."
        breadcrumbs={[{ label: 'AI Intelligence', to: '/analytics/demand' }, { label: 'ML Model Analytics' }]}
        badge={<Badge tone="warning" dot>Awaiting Training Metrics</Badge>}
      />

      {/* Honesty / scientific integrity banner */}
      <div className="flex items-start gap-3 rounded-xl border border-[var(--status-warning)]/35 bg-[var(--status-warning-soft)]/50 p-4 text-xs">
        <Info className="h-4 w-4 mt-0.5 shrink-0" style={{ color: 'var(--status-warning)' }} />
        <p style={{ color: 'var(--text-primary)' }}>
          <strong>Scientific Integrity Notice:</strong> {note} No fabricated accuracy scores,
          fake feature weights, or simulated training results are displayed here.
        </p>
      </div>

      {/* Model Comparison Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {models.map((model) => (
          <Card key={model.id} variant="ai" className="panel-accent-top">
            <CardHeader>
              <div>
                <CardTitle>{model.name}</CardTitle>
                <CardDescription>{model.type}</CardDescription>
              </div>
              <Badge tone="neutral" size="xs">{model.status}</Badge>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-2.5 text-center">
                {[
                  { label: 'MAE', value: model.mae },
                  { label: 'RMSE', value: model.rmse },
                  { label: 'R²', value: model.r2 },
                ].map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)]/65 py-2.5"
                  >
                    <p className="text-[10px] font-bold" style={{ color: 'var(--text-muted)' }}>
                      {metric.label}
                    </p>
                    <p className="mt-1 font-display text-sm font-extrabold" style={{ color: 'var(--text-secondary)' }}>
                      {metric.value ?? 'Pending'}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {model.notes}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Chart Placeholders */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Actual vs. Predicted Evaluation Plot</CardTitle>
              <CardDescription>Populates automatically once test predictions are loaded</CardDescription>
            </div>
            <Cpu className="h-4 w-4" style={{ color: 'var(--accent-secondary)' }} />
          </CardHeader>
          <CardContent>
            <EmptyState
              icon={<Cpu className="h-5 w-5" />}
              title="No training run connected yet"
              description="Connect your Python/FastAPI model artifact endpoint (/ai/models/metrics) to render actual vs. predicted demand scatter and residual plots."
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <CardTitle>Feature Importance Visualization</CardTitle>
              <CardDescription>Tree-based / permutation importances placeholder</CardDescription>
            </div>
            <Layers className="h-4 w-4" style={{ color: 'var(--accent-secondary)' }} />
          </CardHeader>
          <CardContent>
            <EmptyState
              icon={<Layers className="h-5 w-5" />}
              title="Awaiting fitted model artifacts"
              description="SHAP or native feature importances for Random Forest and XGBoost will populate here after offline training completes."
            />
          </CardContent>
        </Card>
      </div>

      {/* Feature Schema & Planned Experiments */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <Card className="lg:col-span-6">
          <CardHeader>
            <div>
              <CardTitle>Planned Training Feature Schema</CardTitle>
              <CardDescription>Input signals defined for the demand forecasting dataset</CardDescription>
            </div>
            <Database className="h-4 w-4" style={{ color: 'var(--accent-secondary)' }} />
          </CardHeader>
          <CardContent className="divide-y divide-[var(--border-subtle)] p-0">
            {features.map((feat) => (
              <div key={feat.name} className="flex items-start justify-between gap-3 px-5 py-3 text-xs">
                <div>
                  <p className="font-bold" style={{ color: 'var(--text-primary)' }}>{feat.name}</p>
                  <p style={{ color: 'var(--text-muted)' }}>{feat.description}</p>
                </div>
                <Badge tone="cyan" size="xs">{feat.category}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="lg:col-span-6">
          <CardHeader>
            <div>
              <CardTitle>Research Experiment Dashboard</CardTitle>
              <CardDescription>Planned evaluation studies for capstone report</CardDescription>
            </div>
            <FlaskConical className="h-4 w-4" style={{ color: 'var(--accent-secondary)' }} />
          </CardHeader>
          <CardContent className="space-y-3">
            {experiments.map((exp) => (
              <div
                key={exp.id}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)]/55 p-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
                    {exp.title}
                  </p>
                  <Badge tone="neutral" size="xs">{exp.status}</Badge>
                </div>
                <p className="mt-1 text-[11px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {exp.objective}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
