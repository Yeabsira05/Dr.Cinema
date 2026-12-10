import type { MovieSummary, Screening, ShowtimeMovie } from '@/types/movie';

export type CinemaMovie = {
  movie: MovieSummary;
  screenings: Screening[]; // this movie's screenings at this cinema
};

export type CinemaSection = {
  cinemaId: number;
  title: string;
  data: CinemaMovie[];
};

// The API groups showtimes per movie; Home wants them per cinema.
// A movie shown in several cinemas appears in each of them.
// cinemaNames (from /theaters) keeps names consistent with the Cinemas tab.
export function groupByCinema(
  movies: ShowtimeMovie[],
  cinemaNames: Map<number, string> = new Map(),
): CinemaSection[] {
  const sections = new Map<number, CinemaSection>();

  for (const movie of movies) {
    for (const cinema of movie.showtimes) {
      let section = sections.get(cinema.cinemaId);
      if (!section) {
        section = {
          cinemaId: cinema.cinemaId,
          title: cinemaNames.get(cinema.cinemaId) ?? cinema.cinemaName,
          data: [],
        };
        sections.set(cinema.cinemaId, section);
      }
      section.data.push({ movie, screenings: cinema.screenings });
    }
  }

  return [...sections.values()].sort((a, b) =>
    a.title.localeCompare(b.title, 'is'),
  );
}
