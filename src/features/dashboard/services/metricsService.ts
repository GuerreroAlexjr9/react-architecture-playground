import { jsonOrThrow, type ListResponse, type MetricRecord } from '../../../shared/types/api.types';

export async function fetchMetrics(): Promise<MetricRecord[]> {
  const res = await fetch('/api/metrics');
  const body = await jsonOrThrow<{ data: MetricRecord[] }>(res);
  return body.data;
}

export async function fetchUsersCount(): Promise<number> {
  const res = await fetch('/api/users');
  const body = await jsonOrThrow<ListResponse<unknown>>(res);
  return body.total;
}
