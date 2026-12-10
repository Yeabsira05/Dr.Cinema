import { getWatchlist } from '@/services/watchlist';
import { useQuery } from '@tanstack/react-query';
import { queryKeys } from './query-keys';

// The user's watchlist. Key is under ['me'], so it is cleared and refreshed
// together with the other personal data.
export function useWatchlist() {
  return useQuery({
    queryKey: queryKeys.watchlist,
    queryFn: getWatchlist,
  });
}
