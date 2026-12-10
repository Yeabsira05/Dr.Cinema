import type { ApiResponse } from './common';

// An item from GET /me/list?type=wannasee ("Langar að sjá")
export type ApiWatchlistItem = {
  id: number;
  title: string;
  alternativeTitles: string | null;
  year: number | null;
  poster: string | null;
  plot: string | null; // may contain HTML entities (&mdash; …)
  imdb: string;
  imdb_rating: string | null;
  runtime: number; // minutes, 0 = unknown
  tv_show: number; // 1 = series
  is_icelandic: number;
};

export type ApiWatchlistResponse = ApiResponse<ApiWatchlistItem[]> & {
  meta: { type: string; count: number };
};
