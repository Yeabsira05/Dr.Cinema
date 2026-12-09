import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { UpcomingMovieList } from '@/components/upcoming/upcoming-movie-list/upcoming-movie-list';
import { useUpcomingMovies } from '@/hooks/queries/useUpcomingMovies';
import { sortUpcomingMovies } from '@/utils/upcoming/sort-upcoming-movies';

export function UpcomingView() {
  const { data, isPending, isError, error, refetch } = useUpcomingMovies();

  function handleOpenMovie(movieId: number) {
    router.push({
      pathname: '/movies/[id]',
      params: { id: String(movieId) },
    });
  }

  if (isPending) {
    return <Text>Loading upcoming movies...</Text>;
  }

  if (isError) {
    return (
      <View>
        <Text accessibilityRole="alert">{error.message}</Text>

        <Text accessibilityRole="button" onPress={() => void refetch()}>
          Try again
        </Text>
      </View>
    );
  }

  // Sort the real movie array returned by the service.
  const movies = sortUpcomingMovies(data);

  return <UpcomingMovieList movies={movies} onOpenMovie={handleOpenMovie} />;
}
