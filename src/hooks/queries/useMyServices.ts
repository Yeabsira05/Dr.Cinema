import { getMyServiceIds } from '@/services/streaming';
import { useQuery } from '@tanstack/react-query';
import { queryKeys } from './query-keys';

// Ids of the streaming services the signed-in user has
export function useMyServices() {
  return useQuery({
    queryKey: queryKeys.myServices,
    queryFn: getMyServiceIds,
  });
}
