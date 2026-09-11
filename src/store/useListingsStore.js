import { create } from "zustand";

// YOUR JOB: write the loadListings action, then read the store from the
// components (no props). The state is given.
export const useListingsStore = create((set) => ({
  // ---- state (given) ----
  listings: [],
  status: "loading", // "loading" | "success" | "error"

  // ---- action: YOUR JOB ----
  loadListings: async () => {
    try {
      const data = await getFoodListings();
      set({ listings: data, status: "success" });

      set({
        listings: data,
        status: "success",
      });
    } catch (error) {
      set({
        status: "error",
      });
    }
  },

}));