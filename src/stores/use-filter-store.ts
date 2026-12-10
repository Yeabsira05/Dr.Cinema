import type { MovieFilters } from '@/types/movie';
import { create } from 'zustand';

// What the filters are before the user changes anything (= show everything)
export const DEFAULT_FILTERS: MovieFilters = {
  imdbMin: 0,
  rtMin: 0,
  from: '00:00',
  to: '23:59',
  ageRating: null,
};

type FilterStore = {
  search: string;
  filters: MovieFilters;

  setSearch: (search: string) => void;
  setFilters: (filters: MovieFilters) => void;
  resetFilters: () => void;
};

// Home screen search and filters, kept while the app runs
export const useFilterStore = create<FilterStore>()((set) => ({
  search: '',
  filters: DEFAULT_FILTERS,

  setSearch: (search) => set({ search }),
  setFilters: (filters) => set({ filters }),
  resetFilters: () => set({ search: '', filters: DEFAULT_FILTERS }),
}));
