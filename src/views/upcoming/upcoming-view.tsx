import { router } from 'expo-router';
import { ErrorState } from '@/components/common/error-state/error-state';
import { LoadingState } from '@/components/common/loading-state/loading-state';
import { UpcomingMovieList } from '@/components/upcoming/upcoming-movie-list/upcoming-movie-list';
import { useUpcomingMovies } from '@/hooks/queries/use-upcoming-movies';
import { sortUpcomingMovies } from '@/utils/upcoming/sort-upcoming-movies';

export function UpcomingView() {
  const { data, isPending, isError, refetch, isRefetching } =
    useUpcomingMovies();

  function handleOpenMovie(movieId: number) {
    router.push({
      pathname: '/movies/[id]',
      params: { id: String(movieId) },
    });
  }

  if (isPending) {
    return <LoadingState message="Loading upcoming movies…" />;
  }

  if (isError) {
    return (
      <ErrorState
        message="Could not load upcoming movies"
        onRetry={() => refetch()}
        isRetrying={isRefetching}
      />
    );
  }

  // Sort the real movie array returned by the service.
  const movies = sortUpcomingMovies(data);

  return <UpcomingMovieList movies={movies} onOpenMovie={handleOpenMovie} />;
}
