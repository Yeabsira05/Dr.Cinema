import { useMovie } from '@/hooks/queries/useMovie';
import { MovieInfo } from '@/components/movie/movie-info/movie-info';
import { ScrollView } from 'react-native';
import { LoadingState } from '@/components/common/loading-state/loading-state';
import { ErrorState } from '@/components/common/error-state/error-state';
import { EmptyState } from '@/components/common/empty-state/empty-state';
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

  if (!movie) {
    return <EmptyState message="Movie not found." />;
  }
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: 'white' }}
      contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
    >
      <MovieInfo movie={movie} />
      <MovieTrailer key={movie.id} trailers={movie.trailers} />
      <MovieShowtimes movieId={movieId} cinemaId={cinemaId} />
    </ScrollView>
  );
}
