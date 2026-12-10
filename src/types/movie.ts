// Everything the user can filter by on the Home screen (besides the title search)
export type MovieFilters = {
  imdbMin: number; // 0 = no minimum
  rtMin: number; // 0 = no minimum
  from: string; // "HH:MM"
  to: string; // "HH:MM"
  ageRating: number | null; // exact rating to show (0 = L), null = all ratings
};

// ---------------------------------------------------------------------------
// App movie types (built by the mappers in services/, never raw API data)
// ---------------------------------------------------------------------------

// What every movie has, whichever endpoint it came from
export type MovieSummary = {
  id: number;
  title: string;
  year: number | null;
  poster: string | null;
  duration: number | null; // minutes
  ageRating: number | null; // minimum age: 0 = all ages, null = not rated
  genres: string[];
  imdbRating: number | null; // 0–10, null = no rating
  rtRating: number | null; // Rotten Tomatoes critics %, null = no score
};

// One screening: a single time in a single hall
export type Screening = {
  time: string; // always "HH:MM"
  hall: string;
  language: string | null;
  purchaseUrl: string;
};

// One cinema's screenings of a movie today
export type CinemaShowtimes = {
  cinemaId: number; // same id as Cinema.id
  cinemaName: string;
  screenings: Screening[];
};

// A movie showing today, with the cinemas showing it (from /showtimes)
export type ShowtimeMovie = MovieSummary & {
  showtimes: CinemaShowtimes[];
};

// Everything the movie screen shows (from /movies/{id}?expand=cast,trailer)
export type MovieDetail = MovieSummary & {
  plot: string | null;
  tagline: string | null;
  language: string | null;
  releaseDate: string | null; // "YYYY-MM-DD"
  directors: string[];
  cast: string[];
  trailerYoutubeId: string | null; // first YouTube trailer, null = none
  kvikmyndirUrl: string; // the movie's page on kvikmyndir.is
};
