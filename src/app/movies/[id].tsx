import { Stack, useLocalSearchParams } from 'expo-router';
import { Text } from 'react-native';
import { MovieDetailView } from '@/views/movie/movie-detail-view';

export default function MovieDetailScreen() {
  const { id, cinemaId: cinemaIdParam } = useLocalSearchParams<{
    id: string;
    cinemaId?: string;
  }>();

  const movieId = Number(id);

  const cinemaId =
    cinemaIdParam === undefined ? undefined : Number(cinemaIdParam);

  if (!Number.isInteger(movieId) || movieId <= 0) {
    return <Text>Invalid movie ID.</Text>;
  }

  if (
    cinemaId !== undefined &&
    (!Number.isInteger(cinemaId) || cinemaId <= 0)
  ) {
    return <Text>Invalid cinema ID.</Text>;
  }
  return (
    <>
      <Stack.Screen
        options={{
          title: 'Movie details',
          headerTransparent: false,
          headerStyle: {
            backgroundColor: 'white',
          },
          headerTintColor: 'black',
          contentStyle: {
            backgroundColor: 'white',
          },
        }}
      />
      <MovieDetailView movieId={movieId} cinemaId={cinemaId} />
    </>
  );
}
