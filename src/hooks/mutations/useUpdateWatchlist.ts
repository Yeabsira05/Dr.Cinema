import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateWatchlist } from '@/services/watchlist';
import { useAuthStore } from '@/stores/use-auth-store';
import { queryKeys } from '@/hooks/queries/query-keys';

type UpdateWatchlistInput = {
  movieId: number;
  shouldAdd: boolean;
};

export function useUpdateWatchlist() {
  const queryClient = useQueryClient();
  const userId = useAuthStore((state) => state.user?.id ?? null);

  return useMutation({
    mutationFn: ({ movieId, shouldAdd }: UpdateWatchlistInput) => {
      if (userId === null) {
        throw new Error('Sign in to update your watchlist.');
      }

      return updateWatchlist(movieId, shouldAdd);
    },

    onSuccess: async (_result, { movieId }) => {
      // Refresh both the list and this movie's saved status.
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: queryKeys.watchlist(userId),
        }),
        queryClient.invalidateQueries({
          queryKey: queryKeys.movieStatus(userId, movieId),
        }),
        queryClient.invalidateQueries({
          queryKey: ['me', 'streaming'],
        }),
      ]);
    },
  });
}
