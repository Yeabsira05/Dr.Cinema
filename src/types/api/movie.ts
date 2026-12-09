export type ApiPerson = {
  id: number;
  name: string;
  image: string | null;
};

export type ApiCastMember = ApiPerson & {
  character: string | null;
};

export type ApiTrailer = {
  id: number;
  description: string | null;
  type: string;
  youtubeId: string | null;
  url: string | null;
  thumbnail: string | null;
};

export type ApiMovieRatings = {
  imdb: string | null;
  imdb_votes: number | null;
  rotten_critics: number | null;
  rotten_audience: number | null;
};

export type ApiMovie = {
  id: number;
  title: string;
  year: number | null;
  poster: string | null;
  plot: string | null;
  runtime: number | null;
  language: string | null;
  pg_is: string | null;
  premiere_is: string | null;

  ratings?: ApiMovieRatings | null;
  genres_names?: string[] | null;
  cast?: ApiCastMember[] | null;
  directors?: ApiPerson[] | null;
  writers?: ApiPerson[] | null;
  trailers?: ApiTrailer[] | null;
};
