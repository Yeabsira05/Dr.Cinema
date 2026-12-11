// A movie coming to cinemas (built by services/upcoming.ts)
export type UpcomingMovie = {
  id: number;
  title: string;
  poster: string | null;
  releaseDate: string | null; // "YYYY-MM-DD", null = not announced
};
