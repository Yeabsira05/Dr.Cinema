import { CinemaList } from '@/components/cinema/cinema-list/cinema-list';
import { ErrorState } from '@/components/common/error-state/error-state';
import { LoadingState } from '@/components/common/loading-state/loading-state';
import { useCinemas } from '@/hooks/queries/use-cinemas';
import { router } from 'expo-router';

export function CinemasView() {
  const { data, isPending, isError, refetch, isRefetching } = useCinemas();

  if (isPending) {
    return <LoadingState message="Loading cinemas…" />;
  }
  if (isError) {
    return (
      <ErrorState
        message="Unable to fetch cinemas"
        onRetry={() => refetch()}
        isRetrying={isRefetching}
      />
    );
  }
  return (
    <CinemaList
      cinemas={data}
      onPress={(cinema) => {
        router.push({
          pathname: '/cinemas/[id]',
          params: { id: String(cinema.id) },
        });
      }}
    />
  );
}
