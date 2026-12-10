// A movie or series on the user's watchlist ("Langar að sjá")
export type WatchlistItem = {
  id: number;
  title: string;
  year: number | null;
  poster: string | null;
  plot: string | null;
  duration: number | null; // minutes, null = unknown
  imdbRating: number | null;
  isSeries: boolean;
};
