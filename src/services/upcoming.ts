import type { ApiResponse } from '@/types/api/common';
import type { UpcomingMovie } from '@/types/upcoming';
import { apiClient } from './api-client';

export async function getUpcomingMovies(): Promise<UpcomingMovie[]> {
  const response =
    await apiClient.get<ApiResponse<UpcomingMovie[]>>('/upcoming');

  return response.data;
}
