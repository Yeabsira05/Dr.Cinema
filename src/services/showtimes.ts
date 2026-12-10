import type {
  ApiCinemaShowtimes,
  ApiScreening,
  ApiShowtimeMovie,
  ApiShowtimesResponse,
} from '@/types/api/showtimes';
import type { CinemaShowtimes, Screening, ShowtimeMovie } from '@/types/movie';
import { normalizeTime } from '@/utils/common/normalize-time';
import { cleanTitle } from '@/utils/movie/clean-title';
import { parseAgeRating } from '@/utils/movie/parse-age-rating';
import { parseImdbRating } from '@/utils/movie/parse-imdb-rating';
import { parseRtRating } from '@/utils/movie/parse-rt-rating';
import { apiClient } from './api-client';

function toScreening(screening: ApiScreening): Screening {
  return {
    time: normalizeTime(screening.time),
    hall: screening.hall,
    language: screening.language.trim() || null,
    purchaseUrl: screening.purchase_url,
  };
}

function toCinemaShowtimes(cinema: ApiCinemaShowtimes): CinemaShowtimes {
  // Some cinemas list the same screening twice; keep one per ticket link
  const seen = new Set<string>();
  const screenings = cinema.schedule
    .filter((screening) => {
      if (seen.has(screening.purchase_url)) return false;
      seen.add(screening.purchase_url);
      return true;
    })
    .map(toScreening)
    .sort((a, b) => a.time.localeCompare(b.time));

  return {
    cinemaId: cinema.cinema,
    cinemaName: cinema.cinema_name,
    screenings,
  };
}

function toShowtimeMovie(movie: ApiShowtimeMovie): ShowtimeMovie {
  return {
    id: movie.id,
    title: cleanTitle(movie.title),
    year: movie.year || null,
    poster: movie.poster || null,
    duration: movie.durationMinutes || null,
    ageRating: parseAgeRating(movie.certificateIS),
    genres: movie.genres_names ?? [],
    imdbRating: parseImdbRating(movie.ratings?.imdb ?? null),
    rtRating: parseRtRating(movie.ratings?.rotten_critics ?? null),
    showtimes: movie.showtimes.map(toCinemaShowtimes),
  };
}

// Today's movies in cinemas, each with the cinemas and times showing it.
// The API also accepts ?date=YYYY-MM-DD or ?offset=<days>; today is the default.
export async function getShowtimes(): Promise<ShowtimeMovie[]> {
  const response = await apiClient.get<ApiShowtimesResponse>('/showtimes');
  return response.data.map(toShowtimeMovie);
}
