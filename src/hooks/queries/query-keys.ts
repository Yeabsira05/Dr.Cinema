// Each query , like cinema

export const queryKeys = {
  cinemas: ['cinemas'] as const,
  movie: (movieId: number) => ['movie', movieId] as const,
  sessionStartup: ['session-startup'] as const,
};
