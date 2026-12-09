import type { ApiResponse } from '@/types/api/common';
import type { ApiTheater } from '@/types/api/theater';
import type { Cinema } from '@/types/cinema';
import { htmlToPlainText } from '@/utils/common/html-to-plain-text';
import { toWebsiteUrl } from '@/utils/common/to-website-url';
import { apiClient } from './api-client';

function toCinema(theater: ApiTheater): Cinema {
  const fixedWebsite = toWebsiteUrl(theater.website);
  const fixedDescription = htmlToPlainText(theater.description);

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
