// An item from /upcoming (only the fields the app uses)
export type ApiUpcomingMovie = {
  id: number;
  title: string;
  poster: string | null;
  premiere_is: string | null; // "YYYY-MM-DD"
};
