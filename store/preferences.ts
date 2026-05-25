import { create } from "zustand";
import type { BiasScore } from "../lib/types";

interface PreferencesState {
  biasFilter: [BiasScore, BiasScore];
  selectedSourceIds: string[];
  setBiasFilter: (range: [BiasScore, BiasScore]) => void;
  toggleSource: (id: string) => void;
  resetFilters: () => void;
}

export const usePreferencesStore = create<PreferencesState>((set, get) => ({
  biasFilter: [-10, 10],
  selectedSourceIds: [],

  setBiasFilter: (range) => set({ biasFilter: range }),

  toggleSource: (id) => {
    const current = get().selectedSourceIds;
    const next = current.includes(id)
      ? current.filter((sourceId) => sourceId !== id)
      : [...current, id];
    set({ selectedSourceIds: next });
  },

  resetFilters: () => set({ biasFilter: [-10, 10], selectedSourceIds: [] }),
}));
