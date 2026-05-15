import { jsonOrThrow, type ListResponse, type UserRecord } from '../../../shared/types/api.types';
import type { UserRole } from '../../auth/types/auth.types';

export interface FetchUsersOptions {
  role?: UserRole;
}

export async function fetchUsers(options: FetchUsersOptions = {}): Promise<ListResponse<UserRecord>> {
  const params = new URLSearchParams();
  if (options.role) params.set('role', options.role);
  const qs = params.toString();
  const res = await fetch(`/api/users${qs ? `?${qs}` : ''}`);
  return jsonOrThrow<ListResponse<UserRecord>>(res);
}
