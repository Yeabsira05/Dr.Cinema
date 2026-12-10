// Temporary movie types for building the Home screen UI.
// TODO: replace with the real types once movie fetching is in place.
export type Movie = {
  id: number;
  title: string;
  year: number;
  genre: string;
  imdb: number; // IMDb score out of 10
  rottenTomatoes: number; // percent, 0–100
  ageRating: string; // "L", "7", "12", "16" or "18"
};

export type Showing = {
  movieId: number; // matches a Movie's id
  cinema: string; // cinema name
  times: string[]; // 24-hour "HH:MM"
};

// Everything the user can filter by on the Home screen
export type MovieFilters = {
  imdbMin: number;
  rtMin: number;
  from: string;
  to: string;
  ageRating: string;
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
