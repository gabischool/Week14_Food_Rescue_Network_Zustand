import { create } from "zustand";

// YOUR JOB: write the loadListings action, then read the store from the
// components (no props). The state is given.
export const useListingsStore = create((set) => ({
  // Initial state
  
    
  // ---- state (given) ----
  listings: [],
  status: "loading", // "loading" | "success" | "error"

  // ---- action: YOUR JOB ----
  // Add loadListings here: move the fetch out of App.jsx's useEffect into this
  // function, and use set({ ... }) in place of setListings / setStatus.
  // loadListings: async () => { ... },
loadListings: async () => { 
  set({status: "loading"})

  try {
      const res = await fetch(
        "https://dummyjson.com/products/category/groceries?limit=8&select=title,description,category,stock"
      );
      const data = await res.json();
      const listings = data.products.map((product) => ({
        id: String(product.id),
        title: product.title,
        provider: "Community grocer",
        category: product.category,
        portions: product.stock,
        description: product.description,
        priority: product.stock < 20 ? "Urgent" : "Standard",
      }));
      console.log("test",listings)
      set({ listings, status: "success" });
      
    } catch {
      set({ status: "error" });
    }
  },


}));
