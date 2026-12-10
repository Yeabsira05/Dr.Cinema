import { create } from 'zustand';

export type TonightFilters = {
  serviceId: string | null; // null = all of the user's services
  maxDuration: number | null; // minutes, null = any length
};

const DEFAULT_TONIGHT_FILTERS: TonightFilters = {
  serviceId: null,
  maxDuration: null,
};

type TonightFilterStore = {
  filters: TonightFilters;
  setServiceId: (serviceId: string | null) => void;
  setMaxDuration: (maxDuration: number | null) => void;
  resetFilters: () => void;
};

// Filters on the Tonight screen, kept while the app runs
export const useTonightFilterStore = create<TonightFilterStore>()((set) => ({
  filters: DEFAULT_TONIGHT_FILTERS,
  setServiceId: (serviceId) =>
    set((state) => ({ filters: { ...state.filters, serviceId } })),
  setMaxDuration: (maxDuration) =>
    set((state) => ({ filters: { ...state.filters, maxDuration } })),
  resetFilters: () => set({ filters: DEFAULT_TONIGHT_FILTERS }),
}));
