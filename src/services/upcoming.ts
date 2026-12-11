import type { ApiResponse } from '@/types/api/common';
import type { ApiUpcomingMovie } from '@/types/api/upcoming';
import type { UpcomingMovie } from '@/types/upcoming';
import { cleanTitle } from '@/utils/movie/clean-title';
import { apiClient } from './api-client';

function toUpcomingMovie(movie: ApiUpcomingMovie): UpcomingMovie {
  return {
    id: movie.id,
    title: cleanTitle(movie.title),
    poster: movie.poster || null,
    releaseDate: movie.premiere_is || null,
  };
}

export async function getUpcomingMovies(): Promise<UpcomingMovie[]> {
  const response =
    await apiClient.get<ApiResponse<ApiUpcomingMovie[]>>('/upcoming');

  return response.data.map(toUpcomingMovie);
}
