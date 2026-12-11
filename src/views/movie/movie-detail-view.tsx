import { useMovie } from '@/hooks/queries/use-movie';
import { MovieInfo } from '@/components/movie/movie-info/movie-info';
import { Stack } from 'expo-router';
import { ScrollView } from 'react-native';
import styles from './movie-detail-view.styles';
import { LoadingState } from '@/components/common/loading-state/loading-state';
import { ErrorState } from '@/components/common/error-state/error-state';
import { MovieTrailer } from '@/components/movie-trailer/movie-trailer';
import { MovieShowtimes } from '@/components/movie/movie-showtimes/movie-showtimes';

type MovieDetailViewProps = {
  movieId: number;
  cinemaId?: number;
};

export function MovieDetailView({ movieId, cinemaId }: MovieDetailViewProps) {
  const {
    data: movie,
    isPending,
    isError,
    refetch,
    isRefetching,
  } = useMovie(movieId);

  if (isPending) {
    return <LoadingState message="Loading movie..." />;
  }

  if (isError) {
    return (
      <ErrorState
        message="Could not load the movie."
        onRetry={() => void refetch()}
        isRetrying={isRefetching}
      />
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      {/* The movie's title in the header bar, like the cinema screen */}
      <Stack.Screen options={{ title: movie.title }} />
      <MovieInfo movie={movie} />
      <MovieTrailer key={movie.id} youtubeId={movie.trailerYoutubeId} />
      <MovieShowtimes movieId={movieId} cinemaId={cinemaId} />
    </ScrollView>
  );
}
