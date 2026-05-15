import { AppShell } from '../../../shared/layouts/app-shell';
import { Sidebar, Topbar } from '../../../shared/components/navigation';
import { PageHeader } from '../../../shared/components/page-header';
import { Card, Badge } from '../../../shared/components/ui';
import { useAuth } from '../../auth/hooks/useAuth';
import { useMetrics, useUsersCount } from '../hooks/useDashboardData';

const trendBadge: Record<'up' | 'down' | 'flat', 'success' | 'danger' | 'neutral'> = {
  up: 'success',
  down: 'danger',
  flat: 'neutral',
};

/**
 * DashboardPage
 * Main application dashboard showing system overview and status
 */
export function DashboardPage() {
  const { user } = useAuth();
  const metrics = useMetrics();
  const usersCount = useUsersCount();

  return (
    <AppShell
      sidebar={<Sidebar />}
      topbar={<Topbar title="Dashboard" />}
    >
      <PageHeader
        title="Welcome back"
        subtitle={`Here's an overview of your architecture foundation, ${user?.name}`}
      />

      {/* Summary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Authenticated Status Card */}
        <Card>
          <div className="flex items-start justify-between mb-4">
            <h3 className="font-semibold text-fg">
              Authenticated
            </h3>
            <Badge variant="success">Active</Badge>
          </div>
          <p className="text-3xl font-bold text-fg mt-4">
            Yes
          </p>
          <p className="text-fg-subtle text-sm mt-2">
            Session active and secured
          </p>
        </Card>

        {/* Current Role Card */}
        <Card>
          <div className="flex items-start justify-between mb-4">
            <h3 className="font-semibold text-fg">
              Current Role
            </h3>
            <Badge variant="default">
              {user?.role.toUpperCase()}
            </Badge>
          </div>
          <p className="text-3xl font-bold text-fg mt-4">
            {user?.name}
          </p>
          <p className="text-fg-subtle text-sm mt-2">
            Authorized for this role
          </p>
        </Card>

        {/* Architecture Status Card */}
        <Card>
          <div className="flex items-start justify-between mb-4">
            <h3 className="font-semibold text-fg">
              Status
            </h3>
            <Badge variant="info">Phase 1</Badge>
          </div>
          <p className="text-3xl font-bold text-fg mt-4">
            Foundation
          </p>
          <p className="text-fg-subtle text-sm mt-2">
            MVP baseline in progress
          </p>
        </Card>
      </div>

      {/* Core Modules Section */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-fg mb-4">
          Core Modules
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Auth Flow Module */}
          <Card
            header={
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-fg">
                  Authentication Module
                </h3>
                <Badge variant="success">Ready</Badge>
              </div>
            }
          >
            <p className="text-fg-muted text-sm">
              Mock sign-in flow with email/password validation, session state management, and role-based access control.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-fg-subtle">
              <li>✓ Login with credentials validation</li>
              <li>✓ User session management</li>
              <li>✓ Mock user storage</li>
            </ul>
          </Card>

          {/* Routing Module */}
          <Card
            header={
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-fg">
                  Routing Layer
                </h3>
                <Badge variant="success">Ready</Badge>
              </div>
            }
          >
            <p className="text-fg-muted text-sm">
              Public and protected routes with intentional navigation rules and automatic redirects.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-fg-subtle">
              <li>✓ Route protection guards</li>
              <li>✓ Authenticated redirects</li>
              <li>✓ Canonical /login entry point</li>
            </ul>
          </Card>

          {/* Testing Foundation Module */}
          <Card
            header={
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-fg">
                  Testing Foundation
                </h3>
                <Badge variant="info">In Progress</Badge>
              </div>
            }
          >
            <p className="text-fg-muted text-sm">
              Test strategy and initial setup ready for auth flow and route guard coverage.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-fg-subtle">
              <li>✓ Vitest configured</li>
              <li>✓ React Testing Library ready</li>
              <li>⧗ Auth tests in progress</li>
            </ul>
          </Card>

          {/* UI System Module */}
          <Card
            header={
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-fg">
                  UI System
                </h3>
                <Badge variant="success">Ready</Badge>
              </div>
            }
          >
            <p className="text-fg-muted text-sm">
              Reusable component library with dark premium tokens and design consistency.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-fg-subtle">
              <li>✓ Tailwind CSS configured</li>
              <li>✓ Dark premium tokens</li>
              <li>✓ Base components (Button, Input, Card)</li>
            </ul>
          </Card>
        </div>
      </div>

      {/* Live Metrics Section (powered by TanStack Query + MSW) */}
      <section aria-labelledby="live-metrics-heading" className="mb-8">
        <div className="flex items-end justify-between mb-4">
          <h2 id="live-metrics-heading" className="text-xl font-bold text-fg">
            Live Metrics
          </h2>
          <p className="text-xs text-fg-subtle">
            {usersCount.isPending
              ? 'Loading team…'
              : usersCount.isError
                ? 'Team unavailable'
                : `${usersCount.data} teammates`}
          </p>
        </div>

        {metrics.isPending ? (
          <div
            role="status"
            aria-live="polite"
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {Array.from({ length: 4 }).map((_, i) => (
              <Card key={i}>
                <div className="h-4 w-24 rounded bg-line animate-pulse" />
                <div className="h-8 w-16 rounded bg-line animate-pulse mt-3" />
              </Card>
            ))}
            <span className="sr-only">Loading metrics…</span>
          </div>
        ) : metrics.isError ? (
          <Card>
            <p role="alert" className="text-danger text-sm">
              Couldn't load metrics. Please retry.
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {metrics.data.map((m) => (
              <Card key={m.id}>
                <div className="flex items-start justify-between">
                  <h3 className="text-sm font-medium text-fg-muted">
                    {m.label}
                  </h3>
                  <Badge variant={trendBadge[m.trend]}>
                    {m.trend === 'flat' ? '—' : m.trend === 'up' ? '↑' : '↓'}{' '}
                    {Math.abs(m.delta)}
                  </Badge>
                </div>
                <p className="text-3xl font-bold text-fg mt-3">{m.value}</p>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* Technical Overview Section */}
      <Card>
        <h3 className="text-lg font-bold text-fg mb-6">
          Technical Overview
        </h3>        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: 'Frontend', value: 'React 19' },
            { label: 'Language', value: 'TypeScript' },
            { label: 'Build Tool', value: 'Vite' },
            { label: 'Routing', value: 'React Router 7' },
            { label: 'State', value: 'Zustand' },
            { label: 'Styling', value: 'Tailwind CSS' },
            { label: 'Testing', value: 'Vitest' },
            { label: 'Phase', value: 'MVP Foundation' },
          ].map((item) => (
            <div key={item.label} className="border-l border-line pl-4">
              <p className="text-xs text-fg-subtle uppercase tracking-wide">
                {item.label}
              </p>
              <p className="text-sm font-semibold text-fg mt-1">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </Card>

      {/* Next Steps */}
      <Card className="mt-8 bg-primary-soft border-primary/30">
        <h3 className="text-lg font-bold text-fg mb-2">
          Next Implementation Goals
        </h3>
        <p className="text-fg-muted text-sm mb-4">
          This foundation is ready for the following phases:
        </p>
        <ul className="space-y-2 text-sm text-fg-muted">
          <li>📋 Complete test coverage for auth flow and route protection</li>
          <li>🎨 Expand component library with advanced UI patterns</li>
          <li>📊 Add dashboard modules and real data integration</li>
          <li>🔐 Implement real authentication backend integration</li>
        </ul>
      </Card>
    </AppShell>
  );
}