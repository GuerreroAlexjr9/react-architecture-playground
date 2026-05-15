import { QueryClient } from '@tanstack/react-query';

/**
 * Build a fresh QueryClient with retries and caching disabled, so tests
 * are deterministic and don't share state across cases.
 */
export function createTestQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: { retry: false, gcTime: 0, staleTime: 0 },
      mutations: { retry: false },
    },
  });
}
