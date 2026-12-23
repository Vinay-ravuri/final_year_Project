import { useState } from 'react';
import { CheckCircle2, Download, FileBarChart2 } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  PageHeader,
} from '@/components/common';

const REPORT_TEMPLATES = [
  {
    id: 'rep-1',
    title: 'Zone Demand & Supply Summary',
    format: 'CSV (Demo)',
    description: 'Snapshot of simulated zone demand, driver supply, and rule-based multipliers.',
  },
  {
    id: 'rep-2',
    title: 'Daily Rides & Revenue Ledger',
    format: 'CSV (Demo)',
    description: 'Sample booking log including distances, categories, and statuses.',
  },
  {
    id: 'rep-3',
    title: 'ML Evaluation Export Schema',
    format: 'JSON Schema',
    description: 'Template structure prepared for future MAE, RMSE, and R² experiment outputs.',
  },
];

export function ReportsPage() {
  const [downloaded, setDownloaded] = useState(null);

  const handleDemoExport = (report) => {
    setDownloaded(report.id);
    setTimeout(() => setDownloaded(null), 2200);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports & Exports"
        subtitle="Structured mobility report templates ready for FastAPI export endpoints."
        breadcrumbs={[{ label: 'Overview', to: '/dashboard' }, { label: 'Reports' }]}
        badge={<Badge tone="neutral">Demo Preview</Badge>}
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {REPORT_TEMPLATES.map((report) => {
          const isDone = downloaded === report.id;
          return (
            <Card key={report.id} className="flex flex-col justify-between">
              <CardHeader>
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <FileBarChart2 className="h-4 w-4" style={{ color: 'var(--accent-secondary)' }} />
                    {report.title}
                  </CardTitle>
                  <CardDescription className="mt-1">{report.format}</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {report.description}
                </p>
                <Button
                  variant={isDone ? 'accent' : 'outline'}
                  size="sm"
                  className="w-full"
                  onClick={() => handleDemoExport(report)}
                  leftIcon={isDone ? <CheckCircle2 className="h-4 w-4" /> : <Download className="h-4 w-4" />}
                >
                  {isDone ? 'Simulated Export Ready' : 'Preview Export (Demo)'}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
