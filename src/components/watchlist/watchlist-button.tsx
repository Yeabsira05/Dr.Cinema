import { Text, View } from 'react-native';
import { ActionButton } from '@/components/common/action-button';
import { useMovieStatus } from '@/hooks/queries/use-movie-status';
import { useUpdateWatchlist } from '@/hooks/mutations/use-update-watchlist';
import styles from './watchlist-button.styles';

type WatchlistButtonProps = {
  movieId: number;
};

export function WatchlistButton({ movieId }: WatchlistButtonProps) {
  const statusQuery = useMovieStatus(movieId);
  const watchlistMutation = useUpdateWatchlist();

  if (statusQuery.isPending) {
    return <Text>Checking watchlist…</Text>;
  }

  if (statusQuery.isError) {
    return (
      <View style={styles.container}>
        <Text accessibilityRole="alert">Could not check your watchlist.</Text>

        <ActionButton
          label="Try again"
          onPress={() => void statusQuery.refetch()}
          disabled={statusQuery.isFetching}
          variant="secondary"
        />
      </View>
    );
  }

  const isSaved = statusQuery.data.wannasee === 1;

  function handlePress() {
    watchlistMutation.mutate({
      movieId,
      shouldAdd: !isSaved,
    });
  }

  return (
    <View style={styles.container}>
      <ActionButton
        label={
          watchlistMutation.isPending
            ? 'Updating…'
            : isSaved
              ? '♥ Watchlisted'
              : '♡ Add to watchlist'
        }
        onPress={handlePress}
        disabled={watchlistMutation.isPending || statusQuery.isFetching}
        variant={isSaved ? 'secondary' : 'primary'}
      />

      {watchlistMutation.isError && (
        <Text style={styles.error} accessibilityRole="alert">
          Could not update your watchlist. Please try again.
        </Text>
      )}
    </View>
  );
}
