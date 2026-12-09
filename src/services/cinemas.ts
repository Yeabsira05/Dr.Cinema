import type { ApiResponse } from '@/types/api/common';
import type { ApiTheater } from '@/types/api/theater';
import type { Cinema } from '@/types/cinema';
import { toWebsiteUrl } from '@/utils/common/to-website-url';
import { apiClient } from './api-client';

function toCinema(theater: ApiTheater) {
  // Need to fix website, description
  let fixedWebsite = toWebsiteUrl(theater.website);
  let fixedDescription = theater.description;
  if (fixedDescription !== null && fixedDescription !== '') {
    fixedDescription = fixedDescription.replace('<br>', '');
  }
  const cinema: Cinema = {
    id: theater.id,
    name: theater.name,
    address: theater.address,
    city: theater.city,
    website: fixedWebsite,
    description: fixedDescription,
    phone: theater.phone,
  };
  return cinema;
}

export async function getCinemas(): Promise<Cinema[]> {
  const response = await apiClient.get<ApiResponse<ApiTheater[]>>('/theaters');
  return response.data.map(toCinema);
}
