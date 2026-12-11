import { CinemaInfoCard } from '@/components/cinema/cinema-info-card/cinema-info-card';
import { EmptyState } from '@/components/common/empty-state/empty-state';
import { ErrorState } from '@/components/common/error-state/error-state';
import { LoadingState } from '@/components/common/loading-state/loading-state';
import { SectionHeader } from '@/components/common/section-header/section-header';
import { MovieRow } from '@/components/movie/movie-row/movie-row';
import { useCinema } from '@/hooks/queries/use-cinemas';
import { useShowtimes } from '@/hooks/queries/use-showtimes';
import { groupByCinema } from '@/utils/movie/group-by-cinema';
import { Stack, router } from 'expo-router';
import { FlatList, View } from 'react-native';
import styles from './cinema-detail-view.styles';

type CinemaDetailViewProps = {
  cinemaId: number;
};

export function CinemaDetailView({ cinemaId }: CinemaDetailViewProps) {
  const {
    data: cinema,
    isPending: isCinemaPending,
    isError: isCinemaError,
    refetch: refetchCinema,
    isRefetching: isRefetchingCinema,
  } = useCinema(cinemaId);

  const {
    data: showtimes,
    isPending: isShowtimesPending,
    isError: isShowtimesError,
    refetch: refetchShowtimes,
    isRefetching: isRefetchingShowtimes,
  } = useShowtimes();

  if (isCinemaPending || isShowtimesPending)
    return <LoadingState message="Loading please wait" />;

  if (isCinemaError)
    return (
      <ErrorState
        message="Failed to get the cinema"
        onRetry={refetchCinema}
        isRetrying={isRefetchingCinema}
      />
    );

  if (isShowtimesError)
    return (
      <ErrorState
        message="Failed to get the movie showtimes"
        onRetry={refetchShowtimes}
        isRetrying={isRefetchingShowtimes}
      />
    );

  if (!cinema) return <EmptyState message="Cinema not found" />;

  const moviesAtThisCinema =
    groupByCinema(showtimes).find((section) => section.cinemaId === cinemaId)
      ?.data ?? [];

  return (
    <View style={styles.screen}>
      <Stack.Screen
        options={{
          title: cinema.name,
          headerTransparent: false,
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerTintColor: '#111827',
          contentStyle: {
            backgroundColor: '#fff',
          },
        }}
      />
      <CinemaInfoCard cinema={cinema} />
      <SectionHeader title="Today" />
      <FlatList
        data={moviesAtThisCinema}
        keyExtractor={(item) => String(item.movie.id)}
        renderItem={({ item }) => (
          <MovieRow
            movie={item.movie}
            screenings={item.screenings}
            onPress={() =>
              router.push({
                pathname: '/movies/[id]',
                params: {
                  id: String(item.movie.id),
                  cinemaId: String(cinemaId),
                },
              })
            }
          />
        )}
        ListEmptyComponent={
          <EmptyState message="No screenings today" icon="film-outline" />
        }
      />
    </View>
  );
}
