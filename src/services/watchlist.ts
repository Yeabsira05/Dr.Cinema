import { apiClient } from '@/services/api-client';
import type { ApiResponse } from '@/types/api/common';
import type { ApiMovieStatus, ApiWatchlistMovie } from '@/types/api/watchlist';
import type { MovieSummary } from '@/types/movie';

// Get the signed-in user's saved movies.
export async function getWatchlist(): Promise<MovieSummary[]> {
  const response = await apiClient.get<ApiResponse<ApiWatchlistMovie[]>>(
    '/me/list?type=wannasee',
  );

  // Convert API movies into the shared shape used by MovieRow.
  return response.data.map((movie) => ({
    id: movie.id,
    title: movie.title,
    year: movie.year,
    poster: movie.poster,
    duration: movie.runtime,
    ageRating: null,
    genres: [],
    imdbRating: null,
    rtRating: null,
  }));
}

// Check whether a particular movie is saved.
export async function getMovieStatus(movieId: number): Promise<ApiMovieStatus> {
  const response = await apiClient.get<ApiResponse<ApiMovieStatus>>(
    `/me/movies/${movieId}/status`,
  );

  return response.data;
}

// Add or remove a movie from the signed-in user's watchlist.
export async function updateWatchlist(
  movieId: number,
  shouldAdd: boolean,
): Promise<void> {
  await apiClient.post<unknown>('/me/list', {
    movie: movieId,
    list: 'wannasee',
    type: shouldAdd ? 1 : 0,
  });
}
