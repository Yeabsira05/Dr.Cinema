import type { UpcomingMovie } from '@/types/upcoming';

// Soonest release first; movies without a date go last
export function sortUpcomingMovies(movies: UpcomingMovie[]): UpcomingMovie[] {
  // Copy the array so sorting doesn't change the original data.
  return [...movies].sort((a, b) => {
    if (!a.releaseDate && !b.releaseDate) return 0;
    if (!a.releaseDate) return 1;
    if (!b.releaseDate) return -1;

    // "YYYY-MM-DD" dates sort correctly as text
    return a.releaseDate.localeCompare(b.releaseDate);
  });
}
