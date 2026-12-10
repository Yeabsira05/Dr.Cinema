import type {
  ApiWatchlistItem,
  ApiWatchlistResponse,
} from '@/types/api/watchlist';
import type { WatchlistItem } from '@/types/watchlist';
import { htmlToPlainText } from '@/utils/common/html-to-plain-text';
import { cleanTitle } from '@/utils/movie/clean-title';
import { parseImdbRating } from '@/utils/movie/parse-imdb-rating';
import { apiClient } from './api-client';

function toWatchlistItem(item: ApiWatchlistItem): WatchlistItem {
  return {
    id: item.id,
    title: cleanTitle(item.title),
    year: item.year || null,
    poster: item.poster || null,
    plot: htmlToPlainText(item.plot),
    duration: item.runtime > 0 ? item.runtime : null,
    imdbRating: parseImdbRating(item.imdb_rating),
    isSeries: item.tv_show === 1,
  };
}

// The signed-in user's watchlist ("Langar að sjá")
export async function getWatchlist(): Promise<WatchlistItem[]> {
  const response = await apiClient.get<ApiWatchlistResponse>(
    '/me/list?type=wannasee',
  );
  return response.data.map(toWatchlistItem);
}
