import type { TonightFilters } from '@/stores/use-tonight-filter-store';
import type { StreamingMovie } from '@/types/streaming';

export type TonightMovie = StreamingMovie & {
  duration: number | null; // from the watchlist; /me/streaming has none
};

// Adds each movie's duration (from the watchlist, keyed by movie id), then
// applies the service and max-duration filters.
export function filterStreamingMovies(
  movies: StreamingMovie[],
  durations: Map<number, number | null>,
  filters: TonightFilters,
): TonightMovie[] {
  return movies
    .map((movie) => ({ ...movie, duration: durations.get(movie.id) ?? null }))
    .filter(
      (movie) =>
        filters.serviceId === null ||
        movie.offers.some((offer) => offer.providerId === filters.serviceId),
    )
    .filter(
      (movie) =>
        filters.maxDuration === null ||
        // unknown lengths can't be shown to fit a time limit
        (movie.duration !== null && movie.duration <= filters.maxDuration),
    )
    .sort((a, b) => a.title.localeCompare(b.title, 'is'));
}
