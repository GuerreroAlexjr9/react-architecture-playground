import { QueryClientProvider, type QueryClient } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { createTestQueryClient } from './query-client';

interface TestQueryProviderProps {
  children: ReactNode;
  client?: QueryClient;
}

export function TestQueryProvider({ children, client }: TestQueryProviderProps) {
  const queryClient = client ?? createTestQueryClient();
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
