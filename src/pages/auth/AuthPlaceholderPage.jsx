import { ArrowLeft, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge, Button, Card, CardContent } from '@/components/common';

export function AuthPlaceholderPage({ mode = 'login' }) {
  return (
    <Card className="w-full max-w-md">
      <CardContent className="p-8 text-center">
        <div
          className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl"
          style={{
            backgroundColor: 'var(--accent-primary-soft)',
            color: 'var(--accent-primary)',
          }}
        >
          <Lock className="h-5 w-5" />
        </div>
        <Badge tone="cyan" className="mb-3">
          Phase 2 — Authentication
        </Badge>
        <h1
          className="font-display text-xl font-bold"
          style={{ color: 'var(--text-primary)' }}
        >
          {mode === 'register' ? 'Create Account' : 'Sign In to URBANFLOW AI'}
        </h1>
        <p className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
          The authentication layout is wired and themed. Full demo login, registration, and
          validation will be built in Phase 2.
        </p>
        <Link to="/dashboard" className="mt-6 inline-block">
          <Button leftIcon={<ArrowLeft className="h-4 w-4" />}>
            Go to Foundation Hub
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
