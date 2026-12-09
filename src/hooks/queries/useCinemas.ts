import { ONEDAY } from '@/constants/time';
import { getCinemas } from '@/services/cinemas';
import { useQuery } from '@tanstack/react-query';
import { queryKeys } from './query-keys';

// All cinemas, sorted and grouped by the list itself.
export function useCinemas() {
  return useQuery({
    staleTime: ONEDAY, // Don't expect this data to change often
    queryKey: queryKeys.cinemas,
    queryFn: getCinemas,
  });
}

// One cinema, picked out of the same cached list (same query key = no extra request).
export function useCinema(cinemaId: number) {
  return useQuery({
    staleTime: ONEDAY,
    queryKey: queryKeys.cinemas,
    queryFn: getCinemas,
    select: (cinemas) => cinemas.find((c) => c.id === cinemaId),
  });
}
