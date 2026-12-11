import { Alert, Linking, Pressable, Text, View } from 'react-native';
import { useShowtimes } from '@/hooks/queries/use-showtimes';
import { LoadingState } from '@/components/common/loading-state/loading-state';
import { ErrorState } from '@/components/common/error-state/error-state';
import { EmptyState } from '@/components/common/empty-state/empty-state';
import styles from './movie-showtimes.styles';

type MovieShowtimesProps = {
  movieId: number;
  cinemaId?: number;
};

export function MovieShowtimes({ movieId, cinemaId }: MovieShowtimesProps) {
  const { data, isPending, isError, refetch, isRefetching } = useShowtimes();

  async function openTicket(url: string) {
    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert('Could not open link', 'Please try again.');
    }
  }

  if (isPending) {
    return <LoadingState message="Loading showtimes..." />;
  }

  if (isError) {
    return (
      <ErrorState
        message="Could not load showtimes."
        onRetry={() => void refetch()}
        isRetrying={isRefetching}
      />
    );
  }

  const movie = data.find((item) => item.id === movieId);

  const cinemas = (movie?.showtimes ?? []).filter(
    (cinema) =>
      cinema.screenings.length > 0 &&
      (cinemaId === undefined || cinema.cinemaId === cinemaId),
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Today’s showtimes</Text>

      {cinemas.length === 0 ? (
        <EmptyState message="No showtimes available today." />
      ) : (
        cinemas.map((cinema) => (
          <View key={cinema.cinemaId} style={styles.cinema}>
            <Text style={styles.name}>{cinema.cinemaName}</Text>

            <View style={styles.times}>
              {cinema.screenings.map((screening) => (
                <Pressable
                  key={`${screening.time}-${screening.hall}-${screening.purchaseUrl}`}
                  disabled={!screening.purchaseUrl}
                  accessibilityRole="link"
                  accessibilityLabel={`Buy tickets at ${cinema.cinemaName} for ${screening.time}`}
                  onPress={() => void openTicket(screening.purchaseUrl)}
                  style={({ pressed }) => [
                    styles.ticket,
                    pressed && styles.pressed,
                  ]}
                >
                  <Text style={styles.time}>{screening.time} · Buy ticket</Text>
                </Pressable>
              ))}
            </View>
          </View>
        ))
      )}
    </View>
  );
}
