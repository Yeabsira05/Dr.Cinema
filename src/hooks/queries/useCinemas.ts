import { ONEDAY } from '@/constants/time';
import { getCinemas } from '@/services/cinemas';
import { useQuery } from '@tanstack/react-query';
import { queryKeys } from './query-keys';

export function useCinemas() {
  return useQuery({
    staleTime: ONEDAY, // Don't expect this data to change often
    queryKey: queryKeys.cinemas,
    queryFn: getCinemas,
  });
}
