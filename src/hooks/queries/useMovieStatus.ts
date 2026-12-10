import { useQuery } from '@tanstack/react-query';
import { getMovieStatus } from '@/services/watchlist';
import { useAuthStore } from '@/stores/use-auth-store';
import { queryKeys } from './query-keys';

export function useMovieStatus(movieId: number) {
  const userId = useAuthStore((state) => state.user?.id ?? null);

  return useQuery({
    queryKey: queryKeys.movieStatus(userId, movieId),
    queryFn: () => getMovieStatus(movieId),
    enabled: userId !== null,
  });
}
