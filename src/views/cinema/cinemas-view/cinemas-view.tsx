import { CinemaList } from '@/components/cinema/cinema-list/cinema-list';
import { useCinemas } from '@/hooks/queries/useCinemas';
import { ActivityIndicator, Text } from 'react-native';

export function CinemasView() {
  const { data, isPending, isError, refetch } = useCinemas();

  if (isPending) {
    // TODO should be some loading component, telling user what is being loaded
    return <ActivityIndicator />;
  }
  if (isError) {
    return (
      // TODO, should probably be some component
      <Text onPress={() => refetch()}>
        Could not fetch data, press to retry
      </Text>
    );
  }
  return (
    <CinemaList
      cinemas={data}
      onPress={(cinema) => console.log(cinema.name)} // TODO, route to cinema-detail-view when that is ready
    />
  );
}
