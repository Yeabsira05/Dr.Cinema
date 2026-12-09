import { UpcomingMovieList } from '@/components/upcoming/upcoming-movie-list/upcoming-movie-list';
import { MOCK_UPCOMING_MOVIES } from '@/mocks/upcoming.mock';
import { sortUpcomingMovies } from '@/utils/upcoming/sort-upcoming-movies';
import { router } from 'expo-router';

export function UpcomingView() {
  // Get a copy of the movies ordered by release date.
  const movies = sortUpcomingMovies(MOCK_UPCOMING_MOVIES);

  function handleOpenMovie(movieId: number) {
    router.push({
      pathname: '/movies/[id]',
      params: { id: String(movieId) },
    });
  }
  return <UpcomingMovieList movies={movies} onOpenMovie={handleOpenMovie} />;
}
