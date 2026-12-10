import { FIFTEEN_MINUTES } from '@/constants/time';
import { getStreamingMovies } from '@/services/streaming';
import { useQuery } from '@tanstack/react-query';
import { queryKeys } from './query-keys';

// Watchlist movies streamable on the given services
export function useStreamingMovies(serviceIds: string[]) {
  return useQuery({
    staleTime: FIFTEEN_MINUTES,
    queryKey: queryKeys.streaming(serviceIds),
    queryFn: () => getStreamingMovies(serviceIds),
    enabled: serviceIds.length > 0, // nothing to ask for without services
  });
}
