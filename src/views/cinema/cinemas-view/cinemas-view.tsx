import { CinemaList } from '@/components/cinema/cinema-list/cinema-list';
import { ErrorState } from '@/components/common/error-state/error-state';
import { useCinemas } from '@/hooks/queries/useCinemas';
import { ActivityIndicator } from 'react-native';

export function CinemasView() {
  const { data, isPending, isError, refetch, isRefetching } = useCinemas();

  if (isPending) {
    // TODO should be some loading component, telling user what is being loaded
    return <ActivityIndicator />;
  }
  if (isError) {
    return (
      // TODO, should probably be some component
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
      onPress={(cinema) => console.log(cinema.name)} // TODO, route to cinema-detail-view when that is ready
    />
  );
}
