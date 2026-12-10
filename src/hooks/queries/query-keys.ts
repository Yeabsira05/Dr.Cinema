// Each query , like cinema
// tanstack uses it to identify cached data
export const queryKeys = {
  cinemas: ['cinemas'] as const,
  upcoming: ['upcoming'] as const,
  showtimes: ['showtimes'] as const,
  movie: (movieId: number) => ['movie', movieId] as const,
  sessionStartup: ['session-startup'] as const,
  watchlist: (userId: number | null) => ['watchlist', userId] as const,
  movieStatus: (userId: number | null, movieId: number) =>
    ['movie-status', userId, movieId] as const,
};
