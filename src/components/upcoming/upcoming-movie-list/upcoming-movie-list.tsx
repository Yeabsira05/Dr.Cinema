import { EmptyState } from '@/components/common/empty-state/empty-state';
import type { UpcomingMovie } from '@/types/upcoming';
import { FlatList } from 'react-native';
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
      contentContainerStyle={{ flexGrow: 1 }}
      data={movies}
      keyExtractor={(movie) => String(movie.id)}
      renderItem={({ item }) => (
        <UpcomingMovieCard movie={item} onPress={() => onOpenMovie(item.id)} />
      )}
      ListEmptyComponent={<EmptyState message="No upcoming movies yet" />}
    />
  );
}
