import { AppShell } from '../../../shared/layouts/AppShell';
import { Sidebar } from '../../../shared/layouts/Sidebar';
import { Topbar } from '../../../shared/layouts/Topbar';
import { PageHeader } from '../../../shared/layouts/PageHeader';
import { Card } from '../../../shared/components/Card';
import { Badge } from '../../../shared/components/Badge';
import { useAuth } from '../../auth/hooks/useAuth';

/**
 * DashboardPage
 * Main application dashboard showing system overview and status
 */
export function DashboardPage() {
  const { user } = useAuth();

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
            <h3 className="font-semibold text-[var(--text-primary)]">
              Authenticated
            </h3>
            <Badge variant="success">Active</Badge>
          </div>
          <p className="text-3xl font-bold text-[var(--text-primary)] mt-4">
            Yes
          </p>
          <p className="text-[var(--text-muted)] text-sm mt-2">
            Session active and secured
          </p>
        </Card>

        {/* Current Role Card */}
        <Card>
          <div className="flex items-start justify-between mb-4">
            <h3 className="font-semibold text-[var(--text-primary)]">
              Current Role
            </h3>
            <Badge variant="default">
              {user?.role.toUpperCase()}
            </Badge>
          </div>
          <p className="text-3xl font-bold text-[var(--text-primary)] mt-4">
            {user?.name}
          </p>
          <p className="text-[var(--text-muted)] text-sm mt-2">
            Authorized for this role
          </p>
        </Card>

        {/* Architecture Status Card */}
        <Card>
          <div className="flex items-start justify-between mb-4">
            <h3 className="font-semibold text-[var(--text-primary)]">
              Status
            </h3>
            <Badge variant="info">Phase 1</Badge>
          </div>
          <p className="text-3xl font-bold text-[var(--text-primary)] mt-4">
            Foundation
          </p>
          <p className="text-[var(--text-muted)] text-sm mt-2">
            MVP baseline in progress
          </p>
        </Card>
      </div>

      {/* Core Modules Section */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-[var(--text-primary)] mb-4">
          Core Modules
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Auth Flow Module */}
          <Card
            header={
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-[var(--text-primary)]">
                  Authentication Module
                </h3>
                <Badge variant="success">Ready</Badge>
              </div>
            }
          >
            <p className="text-[var(--text-secondary)] text-sm">
              Mock sign-in flow with email/password validation, session state management, and role-based access control.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-[var(--text-muted)]">
              <li>✓ Login with credentials validation</li>
              <li>✓ User session management</li>
              <li>✓ Mock user storage</li>
            </ul>
          </Card>

          {/* Routing Module */}
          <Card
            header={
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-[var(--text-primary)]">
                  Routing Layer
                </h3>
                <Badge variant="success">Ready</Badge>
              </div>
            }
          >
            <p className="text-[var(--text-secondary)] text-sm">
              Public and protected routes with intentional navigation rules and automatic redirects.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-[var(--text-muted)]">
              <li>✓ Route protection guards</li>
              <li>✓ Authenticated redirects</li>
              <li>✓ Canonical /login entry point</li>
            </ul>
          </Card>

          {/* Testing Foundation Module */}
          <Card
            header={
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-[var(--text-primary)]">
                  Testing Foundation
                </h3>
                <Badge variant="info">In Progress</Badge>
              </div>
            }
          >
            <p className="text-[var(--text-secondary)] text-sm">
              Test strategy and initial setup ready for auth flow and route guard coverage.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-[var(--text-muted)]">
              <li>✓ Vitest configured</li>
              <li>✓ React Testing Library ready</li>
              <li>⧗ Auth tests in progress</li>
            </ul>
          </Card>

          {/* UI System Module */}
          <Card
            header={
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-[var(--text-primary)]">
                  UI System
                </h3>
                <Badge variant="success">Ready</Badge>
              </div>
            }
          >
            <p className="text-[var(--text-secondary)] text-sm">
              Reusable component library with dark premium tokens and design consistency.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-[var(--text-muted)]">
              <li>✓ Tailwind CSS configured</li>
              <li>✓ Dark premium tokens</li>
              <li>✓ Base components (Button, Input, Card)</li>
            </ul>
          </Card>
        </div>
      </div>

      {/* Technical Overview Section */}
      <Card>
        <h3 className="text-lg font-bold text-[var(--text-primary)] mb-6">
          Technical Overview
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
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
            <div key={item.label} className="border-l border-[var(--border-default)] pl-4">
              <p className="text-xs text-[var(--text-muted)] uppercase tracking-wide">
                {item.label}
              </p>
              <p className="text-sm font-semibold text-[var(--text-primary)] mt-1">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </Card>

      {/* Next Steps */}
      <Card className="mt-8 bg-[var(--primary-soft)] border-[var(--primary)]/30">
        <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2">
          Next Implementation Goals
        </h3>
        <p className="text-[var(--text-secondary)] text-sm mb-4">
          This foundation is ready for the following phases:
        </p>
        <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
          <li>📋 Complete test coverage for auth flow and route protection</li>
          <li>🎨 Expand component library with advanced UI patterns</li>
          <li>📊 Add dashboard modules and real data integration</li>
          <li>🔐 Implement real authentication backend integration</li>
        </ul>
      </Card>
    </AppShell>
  );
}