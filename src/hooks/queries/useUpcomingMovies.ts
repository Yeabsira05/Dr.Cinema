import { useQuery } from '@tanstack/react-query';
import { getUpcomingMovies } from '@/services/upcoming';
import { queryKeys } from './query-keys';

export function useUpcomingMovies() {
  return useQuery({
    queryKey: queryKeys.upcoming,
    queryFn: getUpcomingMovies,
  });
}
