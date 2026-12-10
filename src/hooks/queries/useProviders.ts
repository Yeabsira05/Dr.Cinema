import { ONEDAY } from '@/constants/time';
import { getProviders } from '@/services/streaming';
import { useQuery } from '@tanstack/react-query';
import { queryKeys } from './query-keys';

export function useProviders() {
  return useQuery({
    staleTime: ONEDAY, // the list of services rarely changes
    queryKey: queryKeys.providers,
    queryFn: getProviders,
  });
}
