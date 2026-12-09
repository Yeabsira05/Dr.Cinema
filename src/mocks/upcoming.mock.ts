import type { UpcomingMovie } from '@/types/upcoming';

export const MOCK_UPCOMING_MOVIES: UpcomingMovie[] = [
  {
    id: 1,
    title: 'Later movie',
    poster: null,
    premiere_is: '2026-12-20',
  },
  {
    id: 2,
    title: 'Earlier movie',
    poster: null,
    premiere_is: '2026-12-10',
  },
  {
    id: 3,
    title: 'Date not announced',
    poster: null,
    premiere_is: null,
  },
];
