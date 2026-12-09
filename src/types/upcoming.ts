export type UpcomingMovie = {
  id: number;
  title: string;
  poster: string | null;
  premiere_is: string | null;
};

export type UpcomingResponse = {
  data: UpcomingMovie[];
};
