import type { ApiResponse } from '@/types/api/common';
import type {
  ApiOffer,
  ApiProvider,
  ApiStreamingResponse,
  ApiStreamingTitle,
} from '@/types/api/streaming';
import type { Offer, Provider, StreamingMovie } from '@/types/streaming';
import { cleanTitle } from '@/utils/movie/clean-title';
import { parseImdbRating } from '@/utils/movie/parse-imdb-rating';
import { apiClient } from './api-client';

function toProvider(provider: ApiProvider): Provider {
  return { id: provider.id, name: provider.name, logo: provider.logo };
}

function toOffer(offer: ApiOffer): Offer {
  return {
    providerId: offer.service,
    providerName: offer.name,
    link: offer.link,
    isFree: offer.type === 'free',
    leavingDate: offer.leavingDate,
  };
}

function toStreamingMovie(title: ApiStreamingTitle): StreamingMovie {
  return {
    id: title.id,
    title: cleanTitle(title.title),
    year: title.year || null,
    poster: title.poster || null,
    imdbRating: parseImdbRating(title.imdb_rating),
    url: title.url,
    offers: title.offers.map(toOffer),
  };
}

// All streaming services the API knows about
export async function getProviders(): Promise<Provider[]> {
  const response =
    await apiClient.get<ApiResponse<ApiProvider[]>>('/streaming/providers');
  return response.data.map(toProvider);
}

// The ids of the services the signed-in user has
export async function getMyServiceIds(): Promise<string[]> {
  const response =
    await apiClient.get<ApiResponse<ApiProvider[]>>('/me/services');
  return response.data.map((provider) => provider.id);
}

// Replaces the user's services (ids must come from /streaming/providers)
export async function saveMyServices(serviceIds: string[]): Promise<void> {
  await apiClient.put('/me/services', { services: serviceIds });
}

// Watchlist movies the user can stream right now on the given services
export async function getStreamingMovies(
  serviceIds: string[],
): Promise<StreamingMovie[]> {
  if (serviceIds.length === 0) return [];

  const provider = encodeURIComponent(serviceIds.join(','));
  const response = await apiClient.get<ApiStreamingResponse>(
    `/me/streaming?type=movie&provider=${provider}`,
  );
  return response.data.map(toStreamingMovie);
}
