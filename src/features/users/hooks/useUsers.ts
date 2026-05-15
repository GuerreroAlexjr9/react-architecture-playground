import { useQuery } from '@tanstack/react-query';
import { fetchUsers, type FetchUsersOptions } from '../services/usersService';

export const usersKeys = {
  all: ['users'] as const,
  list: (options: FetchUsersOptions = {}) =>
    [...usersKeys.all, 'list', options] as const,
};

export function useUsers(options: FetchUsersOptions = {}) {
  return useQuery({
    queryKey: usersKeys.list(options),
    queryFn: () => fetchUsers(options),
  });
}
