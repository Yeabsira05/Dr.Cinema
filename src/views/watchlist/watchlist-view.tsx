import { router } from 'expo-router';
import { FlatList, Text, View } from 'react-native';
import { ActionButton } from '@/components/common/action-button';
import { EmptyState } from '@/components/common/empty-state/empty-state';
import { ErrorState } from '@/components/common/error-state/error-state';
import { LoadingState } from '@/components/common/loading-state/loading-state';
import { MovieRow } from '@/components/movie/movie-row/movie-row';
import { useShowtimes } from '@/hooks/queries/use-showtimes';
import { useWatchlist } from '@/hooks/queries/use-watchlist';
import styles from './watchlist-view.styles';

export function WatchlistView() {
  const watchlistQuery = useWatchlist();
  const showtimesQuery = useShowtimes();

  if (watchlistQuery.isPending) {
    return <LoadingState message="Loading watchlist…" />;
  }

  if (watchlistQuery.isError) {
    return (
      <ErrorState
        message="Could not load your watchlist."
        onRetry={() => void watchlistQuery.refetch()}
        isRetrying={watchlistQuery.isFetching}
      />
    );
  }

  function refresh() {
    void Promise.all([watchlistQuery.refetch(), showtimesQuery.refetch()]);
  }

  return (
    <FlatList
      style={styles.screen}
      contentContainerStyle={styles.content}
      data={watchlistQuery.data}
      keyExtractor={(movie) => String(movie.id)}
      refreshing={watchlistQuery.isRefetching || showtimesQuery.isRefetching}
      onRefresh={refresh}
      ListEmptyComponent={
        <EmptyState message="Your watchlist is empty. Add movies from movie details." />
      }
      ListHeaderComponent={
        watchlistQuery.data.length > 0 ? (
          <View>
            {showtimesQuery.isPending && (
              <Text style={styles.notice}>Checking today’s showtimes…</Text>
            )}

            {showtimesQuery.isError && (
              <View style={styles.noticeContainer}>
                <Text accessibilityRole="alert">
                  Could not load today’s showtimes.
                </Text>
                <ActionButton
                  label="Retry showtimes"
                  onPress={() => void showtimesQuery.refetch()}
                  disabled={showtimesQuery.isFetching}
                  variant="secondary"
                />
              </View>
            )}
          </View>
        ) : undefined
      }
      renderItem={({ item }) => {
        // Match the saved movie with today's showtimes using its ID.
        const todayMovie = showtimesQuery.data?.find(
          (movie) => movie.id === item.id,
        );

        const cinemas =
          todayMovie?.showtimes.filter(
            (cinema) => cinema.screenings.length > 0,
          ) ?? [];

        return (
          <View style={styles.item}>
            <MovieRow
              movie={todayMovie ?? item}
              screenings={[]}
              onPress={() =>
                router.push({
                  pathname: '/movies/[id]',
                  params: { id: String(item.id) },
                })
              }
            />

            {showtimesQuery.isSuccess && cinemas.length > 0 && (
              <View style={styles.showtimes}>
                <Text style={styles.showingToday}>Showing today</Text>

                {cinemas.map((cinema) => (
                  <Text key={cinema.cinemaId} style={styles.cinema}>
                    <Text style={styles.cinemaName}>{cinema.cinemaName}</Text>
                    {' · '}
                    {cinema.screenings
                      .map((screening) => screening.time)
                      .join(' · ')}
                  </Text>
                ))}
              </View>
            )}
          </View>
        );
      }}
    />
  );
}
