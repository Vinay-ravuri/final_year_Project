import { ArrowLeft, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button, Card, CardContent } from '@/components/common';

export function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Card className="w-full max-w-md text-center">
        <CardContent className="py-12 px-8">
          <div
            className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl"
            style={{
              backgroundColor: 'var(--accent-primary-soft)',
              color: 'var(--accent-primary)',
            }}
          >
            <Compass className="h-6 w-6" />
          </div>
          <p
            className="font-display text-4xl font-extrabold tabular-nums"
            style={{ color: 'var(--text-primary)' }}
          >
            404
          </p>
          <h1
            className="mt-2 font-display text-lg font-bold"
            style={{ color: 'var(--text-primary)' }}
          >
            Route not found
          </h1>
          <p className="mt-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
            This URBANFLOW AI path does not exist or has been relocated.
          </p>
          <Link to="/dashboard" className="mt-6 inline-block">
            <Button leftIcon={<ArrowLeft className="h-4 w-4" />}>
              Return to Foundation Hub
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
