// App types for the Tonight screen (built by services/streaming.ts)

export type Provider = {
  id: string; // "netflix", "ruv", ...
  name: string;
  logo: string;
};

export type Offer = {
  providerId: string;
  providerName: string;
  link: string; // opens the title on that service
  isFree: boolean;
  leavingDate: string | null; // "YYYY-MM-DD", null = not leaving
};

export type StreamingMovie = {
  id: number; // same id as the rest of kvikmyndir.is (watchlist, /movies/{id})
  title: string;
  year: number | null;
  poster: string | null;
  imdbRating: number | null;
  url: string; // kvikmyndir.is page
  offers: Offer[];
};
