import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface SavedState {
  savedIds: Set<string>;
  toggleSaved: (id: string) => void;
  isSaved: (id: string) => boolean;
}

type PersistedSavedState = {
  savedIds: string[];
};

export const useSavedStore = create<SavedState>()(
  persist<SavedState, [], [], PersistedSavedState>(
    (set, get) => ({
      savedIds: new Set(),
      toggleSaved: (id) => {
        const next = new Set(get().savedIds);
        if (next.has(id)) {
          next.delete(id);
        } else {
          next.add(id);
        }
        set({ savedIds: next });
      },
      isSaved: (id) => get().savedIds.has(id),
    }),
    {
      name: "saved-articles",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ savedIds: [...state.savedIds] }),
      merge: (persisted, current) => {
        const saved = persisted as PersistedSavedState | undefined;
        return {
          ...current,
          savedIds: new Set(saved?.savedIds ?? []),
        };
      },
    },
  ),
);
