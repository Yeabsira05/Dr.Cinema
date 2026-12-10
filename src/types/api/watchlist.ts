export type ApiWatchlistMovie = {
  id: number;
  title: string;
  year: number | null;
  poster: string | null;
  plot: string | null;
  runtime: number | null;
};

export type ApiMovieStatus = {
  movie_id: number;
  wannasee: 0 | 1;
  seen: 0 | 1;
};
