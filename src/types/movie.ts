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
