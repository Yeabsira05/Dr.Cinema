import { Text, View } from 'react-native';
import { useMovie } from '@/hooks/queries/useMovie';

type MovieDetailViewProps = {
  movieId: number;
};

export function MovieDetailView({ movieId }: MovieDetailViewProps) {
  const { data: movie, isPending, isError, error, refetch } = useMovie(movieId);

  if (isPending) {
    return <Text>Loading movie...</Text>;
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

  if (!movie) {
    return <Text>Movie not found.</Text>;
  }

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text>{movie.title}</Text>

      <Text>Release date: {movie.premiere_is || 'Not announced'}</Text>

      <Text>
        Duration:{' '}
        {movie.runtime == null ? 'Unknown' : `${movie.runtime} minutes`}
      </Text>

      <Text>{movie.plot || 'No description available.'}</Text>
    </View>
  );
}
