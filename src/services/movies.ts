import type { ApiResponse } from '@/types/api/common';
import type { ApiMovie } from '@/types/api/movie';
import { apiClient } from './api-client';

export async function getMovie(movieId: number): Promise<ApiMovie> {
  const response = await apiClient.get<ApiResponse<ApiMovie>>(
    `/movies/${movieId}?expand=cast,trailer`,
  );

  return response.data;
}
