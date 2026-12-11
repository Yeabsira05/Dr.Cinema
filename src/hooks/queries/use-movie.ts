import { useQuery } from '@tanstack/react-query';
import { getMovie } from '@/services/movies';
import { queryKeys } from './query-keys';

export function useMovie(movieId: number) {
  return useQuery({
    queryKey: queryKeys.movie(movieId),
    queryFn: () => getMovie(movieId),
  });
}
