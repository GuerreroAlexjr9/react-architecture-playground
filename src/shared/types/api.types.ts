/**
 * Shared API contracts for the mock backend (MSW).
 * These shapes mirror what a real BFF would return so the UI can be
 * built and tested against realistic data.
 */

import type { UserRole } from '../../features/auth/types/auth.types';

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: string;
}

export interface MetricRecord {
  id: string;
  label: string;
  value: number;
  delta: number;
  trend: 'up' | 'down' | 'flat';
}

export interface ListResponse<T> {
  data: T[];
  total: number;
}

export interface SingleResponse<T> {
  data: T;
}

export class ApiError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export async function jsonOrThrow<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let detail = res.statusText;
    try {
      const body = await res.json();
      if (body?.error) detail = body.error;
    } catch {
      // ignore non-JSON error bodies
    }
    throw new ApiError(res.status, detail);
  }
  return (await res.json()) as T;
}
