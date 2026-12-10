import { useQuery } from '@tanstack/react-query';
import { getWatchlist } from '@/services/watchlist';
import { useAuthStore } from '@/stores/use-auth-store';
import { queryKeys } from './query-keys';

export function useWatchlist() {
  const userId = useAuthStore((state) => state.user?.id ?? null);

  return useQuery({
    queryKey: queryKeys.watchlist(userId),
    queryFn: getWatchlist,
    enabled: userId !== null,
  });
}
