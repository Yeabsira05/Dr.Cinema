import type { ApiResponse } from './common';

// A streaming service, from /streaming/providers and /me/services
export type ApiProvider = {
  id: string; // "netflix", "ruv", ...
  name: string;
  logo: string; // often an SVG
  titles: {
    movies: number;
    series: number;
  };
};

// Where a title can be watched
export type ApiOffer = {
  service: string; // provider id
  name: string;
  logo: string;
  type: string; // "free", "subscription", ...
  link: string; // opens the title on that service
  firstSeen: string | null;
  leavingDate: string | null;
};

// A title from /me/streaming (no duration; that comes from the watchlist)
export type ApiStreamingTitle = {
  id: number;
  title: string;
  year: number | null;
  type: string; // "movie" or "series"
  poster: string | null;
  imdb: string;
  imdb_rating: string | null; // "7.6"
  url: string; // the title's page on kvikmyndir.is
  firstSeen: string | null;
  leavingDate: string | null;
  offers: ApiOffer[];
  isNew: boolean;
};

export type ApiStreamingResponse = ApiResponse<ApiStreamingTitle[]> & {
  meta: { count: number };
};
