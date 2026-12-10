import type { ApiResponse } from './common';

export type ApiScreening = {
  time: string; // "18:20" or "19.00"
  hall: string;
  language: string; // "" = none
  purchase_url: string;
};

export type ApiCinemaShowtimes = {
  cinema: number; // same id as /theaters
  cinema_name: string;
  schedule: ApiScreening[];
};

export type ApiShowtimeMovie = {
  id: number;
  title: string; // may contain soft hyphens
  alternativeTitles: string;
  year: number;
  certificateIS: string; // "12 ára", "Öllum leyfð", ""
  durationMinutes: number;
  poster: string;
  ratings: {
    imdb: string | null; // "7.4", "0" or null
    rotten_critics: number | null; // 0 = no score
    rotten_audience: number | null;
  };
  genres_names: string[];
  showtimes: ApiCinemaShowtimes[];
};

// /showtimes wraps the list like other endpoints, plus the date it covers
export type ApiShowtimesResponse = ApiResponse<ApiShowtimeMovie[]> & {
  date: string; // "2026-12-10"
};
