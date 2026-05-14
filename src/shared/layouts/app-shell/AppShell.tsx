import React, { useState } from 'react';

interface AppShellProps {
  children: React.ReactNode;
  sidebar?: React.ReactNode;
  topbar?: React.ReactNode;
}

/**
 * AppShell component
 * Main layout wrapper for authenticated pages
 * Provides consistent structure with sidebar, topbar, and main content area
 */
export function AppShell({
  children,
  sidebar,
  topbar,
}: AppShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-[var(--bg-app)]">
      {/* Sidebar */}
      {sidebar && (
        <aside
          className={`fixed left-0 top-0 bottom-0 h-screen bg-[var(--bg-surface)] border-r border-[var(--border-default)] transition-all duration-300 ${
            sidebarOpen ? 'w-64' : 'w-0'
          } overflow-hidden z-40`}
        >
          {sidebar}
        </aside>
      )}

      {/* Main content area */}
      <div
        className={`transition-all duration-300 ${
          sidebar ? (sidebarOpen ? 'ml-64' : 'ml-0') : ''
        }`}
      >
        {/* Topbar */}
        {topbar && (
          <div className="sticky top-0 bg-[var(--bg-surface)] border-b border-[var(--border-default)] z-30">
            <div className="flex items-center h-16 px-6">
              {sidebar && (
                <button
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  className="mr-4 p-2 hover:bg-[var(--bg-card)] rounded-[var(--radius-md)] transition-colors"
                  aria-label="Toggle sidebar"
                >
                  <svg
                    className="w-5 h-5 text-[var(--text-primary)]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                </button>
              )}
              {topbar}
            </div>
          </div>
        )}

        {/* Page content */}
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
