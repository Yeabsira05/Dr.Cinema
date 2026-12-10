import type { MovieFilters, ShowtimeMovie } from '@/types/movie';

function passesMinimum(rating: number | null, minimum: number): boolean {
  if (minimum <= 0) return true; // no minimum set
  return rating !== null && rating >= minimum; // unrated movies can't meet a minimum
}

function passesAgeRating(rating: number | null, wanted: number | null): boolean {
  if (wanted === null) return true; // "All ratings"
  return rating === wanted; // unrated movies (null) don't match a specific rating
}

// Applies the Home search and filters. Screenings outside the time range are
// removed, and movies left with no screenings anywhere are dropped.
export function filterShowtimeMovies(
  movies: ShowtimeMovie[],
  search: string,
  filters: MovieFilters,
): ShowtimeMovie[] {
  const query = search.trim().toLowerCase();

  return movies
    .filter(
      (movie) =>
        movie.title.toLowerCase().includes(query) &&
        passesMinimum(movie.imdbRating, filters.imdbMin) &&
        passesMinimum(movie.rtRating, filters.rtMin) &&
        passesAgeRating(movie.ageRating, filters.ageRating),
    )
    .map((movie) => ({
      ...movie,
      showtimes: movie.showtimes
        .map((cinema) => ({
          ...cinema,
          // times are "HH:MM", so plain string comparison works
          screenings: cinema.screenings.filter(
            (screening) =>
              screening.time >= filters.from && screening.time <= filters.to,
          ),
        }))
        .filter((cinema) => cinema.screenings.length > 0),
    }))
    .filter((movie) => movie.showtimes.length > 0);
}
