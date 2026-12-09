import { getCinemas } from '@/services/cinemas';
import { useQuery } from '@tanstack/react-query';
import { queryKeys } from './query-keys';

export function useCinemas() {
  return useQuery({
    queryKey: queryKeys.cinemas,
    queryFn: getCinemas,
  });
}
