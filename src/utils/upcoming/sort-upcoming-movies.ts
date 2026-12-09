import type { UpcomingMovie } from '@/types/upcoming';

export function sortUpcomingMovies(movies: UpcomingMovie[]): UpcomingMovie[] {
  // Copy the array so sorting doesn't change the original data.
  return [...movies].sort((a, b) => {
    if (!a.premiere_is && !b.premiere_is) return 0; // both go last
    if (!a.premiere_is) return 1; // a goes after b
    if (!b.premiere_is) return -1; // a goes before b

    // compares the two dates as text
    return a.premiere_is.localeCompare(b.premiere_is);
  });
}
