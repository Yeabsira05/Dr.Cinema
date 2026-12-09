import { FlatList, Text } from 'react-native';
import type { UpcomingMovie } from '@/types/upcoming';
import { UpcomingMovieCard } from '../upcoming-movie-card/upcoming-movie-card';

type UpcomingMovieListProps = {
  movies: UpcomingMovie[];
  onOpenMovie: (movieId: number) => void;
};

export function UpcomingMovieList({
  movies,
  onOpenMovie,
}: UpcomingMovieListProps) {
  return (
    <FlatList
      data={movies}
      keyExtractor={(movie) => String(movie.id)}
      renderItem={({ item }) => (
        <UpcomingMovieCard movie={item} onPress={onOpenMovie} />
      )}
      ListEmptyComponent={<Text>No upcoming movies available.</Text>}
    />
  );
}
