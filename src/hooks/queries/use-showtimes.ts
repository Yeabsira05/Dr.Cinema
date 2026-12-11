import { FIFTEEN_MINUTES } from '@/constants/time';
import { getShowtimes } from '@/services/showtimes';
import { useQuery } from '@tanstack/react-query';
import { queryKeys } from './query-keys';

// All of today's cinema showtimes, fetched once and shared by every screen
// (Home, cinema details, movie screen, watchlist). Screens filter it themselves.
export function useShowtimes() {
  return useQuery({
    staleTime: FIFTEEN_MINUTES, // times change during the day, but not by the minute
    queryKey: queryKeys.showtimes,
    queryFn: getShowtimes,
  });
}
