import { CinemaInfoCard } from '@/components/cinema/cinema-info-card/cinema-info-card';
import { EmptyState } from '@/components/common/empty-state/empty-state';
import { ErrorState } from '@/components/common/error-state/error-state';
import { LoadingState } from '@/components/common/loading-state/loading-state';
import { SectionHeader } from '@/components/common/section-header/section-header';
import { useCinema } from '@/hooks/queries/useCinemas';
import { Stack } from 'expo-router';
import { View } from 'react-native';
import styles from './cinema-detail-view.styles';

type CinemaDetailViewProps = {
  cinemaId: number;
};

export function CinemaDetailView({ cinemaId }: CinemaDetailViewProps) {
  const {
    data: cinema,
    isPending,
    isError,
    refetch,
    isRefetching,
  } = useCinema(cinemaId);

  if (isPending) return <LoadingState message="Loading please wait" />;

  if (isError)
    return (
      <ErrorState
        message="Failed to get the cinema"
        onRetry={refetch}
        isRetrying={isRefetching}
      />
    );
  if (!cinema) return <EmptyState message="Cinema not found" />;

  return (
    <View style={styles.screen}>
      <Stack.Screen options={{ title: cinema.name }} />
      <CinemaInfoCard cinema={cinema} />
      <SectionHeader title="Today" />
      {/* TODO: today's movies and showtimes (needs /showtimes) */}
    </View>
  );
}
