import type { ApiResponse } from '@/types/api/common';
import type { ApiMovie, ApiPerson } from '@/types/api/movie';
import type { MovieDetail } from '@/types/movie';
import { htmlToPlainText } from '@/utils/common/html-to-plain-text';
import { cleanTitle } from '@/utils/movie/clean-title';
import { kvikmyndirMovieUrl } from '@/utils/movie/kvikmyndir-url';
import { parseAgeRating } from '@/utils/movie/parse-age-rating';
import { parseImdbRating } from '@/utils/movie/parse-imdb-rating';
import { parseRtRating } from '@/utils/movie/parse-rt-rating';
import { apiClient } from './api-client';

function names(people: ApiPerson[] | null | undefined): string[] {
  return (people ?? []).map((person) => person.name).filter(Boolean);
}

function toMovieDetail(movie: ApiMovie): MovieDetail {
  const trailer = movie.trailers?.find(
    (item) => item.type === 'youtube' && item.youtubeId?.trim(),
  );

  return {
    id: movie.id,
    title: cleanTitle(movie.title),
    year: movie.year || null,
    poster: movie.poster || null,
    duration: movie.runtime || null, // 0 = unknown
    ageRating: parseAgeRating(movie.pg_is),
    genres: movie.genres_names ?? [],
    imdbRating: parseImdbRating(movie.ratings?.imdb ?? null),
    rtRating: parseRtRating(movie.ratings?.rotten_critics ?? null),
    plot: htmlToPlainText(movie.plot),
    tagline: movie.tagline?.trim() || null,
    language: movie.language?.trim() || null,
    releaseDate: movie.premiere_is || null,
    directors: names(movie.directors),
    cast: names(movie.cast),
    trailerYoutubeId: trailer?.youtubeId?.trim() ?? null,
    kvikmyndirUrl: kvikmyndirMovieUrl(movie.id),
  };
}

export async function getMovie(movieId: number): Promise<MovieDetail> {
  const response = await apiClient.get<ApiResponse<ApiMovie>>(
    `/movies/${movieId}?expand=cast,trailer`,
  );

  return toMovieDetail(response.data);
}
