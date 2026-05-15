import { useQuery } from '@tanstack/react-query';
import { fetchMetrics, fetchUsersCount } from '../services/metricsService';

export const dashboardKeys = {
  all: ['dashboard'] as const,
  metrics: () => [...dashboardKeys.all, 'metrics'] as const,
  usersCount: () => [...dashboardKeys.all, 'users-count'] as const,
};

export function useMetrics() {
  return useQuery({
    queryKey: dashboardKeys.metrics(),
    queryFn: fetchMetrics,
  });
}

export function useUsersCount() {
  return useQuery({
    queryKey: dashboardKeys.usersCount(),
    queryFn: fetchUsersCount,
  });
}
