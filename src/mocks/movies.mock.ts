import type { Movie, Showing } from '@/types/movie';

// Fake movies and showtimes for building the Home screen UI.
// TODO: remove once real movie data is fetched.
export const MOCK_MOVIES: Movie[] = [
  {
    id: 1,
    title: 'Northern Lights',
    year: 2026,
    genre: 'Drama',
    imdb: 7.8,
    rottenTomatoes: 88,
    ageRating: '12',
  },
  {
    id: 2,
    title: 'Midnight Harbor',
    year: 2026,
    genre: 'Thriller',
    imdb: 7.1,
    rottenTomatoes: 74,
    ageRating: '16',
  },
  {
    id: 3,
    title: 'The Last Glacier',
    year: 2025,
    genre: 'Documentary',
    imdb: 8.2,
    rottenTomatoes: 95,
    ageRating: 'L',
  },
  {
    id: 4,
    title: 'Puffin Patrol',
    year: 2026,
    genre: 'Animation',
    imdb: 6.4,
    rottenTomatoes: 61,
    ageRating: 'L',
  },
];

export const MOCK_SHOWINGS: Showing[] = [
  { movieId: 1, cinema: 'Smárabíó', times: ['18:00', '20:30'] },
  { movieId: 2, cinema: 'Smárabíó', times: ['21:00', '23:15'] },
  { movieId: 4, cinema: 'Smárabíó', times: ['14:00', '16:10'] },
  { movieId: 1, cinema: 'Laugarásbíó', times: ['18:00', '20:30'] },
  { movieId: 3, cinema: 'Laugarásbíó', times: ['17:30', '19:45'] },
  { movieId: 2, cinema: 'Bíó Paradís', times: ['19:00', '22:00'] },
  { movieId: 3, cinema: 'Bíó Paradís', times: ['17:00'] },
];
