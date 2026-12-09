import { Stack, useLocalSearchParams } from 'expo-router';
import { Text } from 'react-native';
import { MovieDetailView } from '@/views/movie/movie-detail-view';

export default function MovieDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  // Route parameters arrive as text.
  const movieId = Number(id);

  if (!Number.isInteger(movieId) || movieId <= 0) {
    return <Text>Invalid movie ID.</Text>;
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
      <MovieDetailView movieId={movieId} />
    </>
  );
}
