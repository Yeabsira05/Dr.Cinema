import { apiClient } from '@/services/api-client';
import type { ApiResponse } from '@/types/api/common';
import type { ApiMovieStatus, ApiWatchlistMovie } from '@/types/api/watchlist';

// Get the signed-in user's saved movies.
export async function getWatchlist(): Promise<ApiWatchlistMovie[]> {
  const response = await apiClient.get<ApiResponse<ApiWatchlistMovie[]>>(
    '/me/list?type=wannasee',
  );

  return response.data;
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
