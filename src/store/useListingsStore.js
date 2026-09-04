import { create } from "zustand";

export const useListingsStore = create((set) => ({
  listings: [],
  status: "loading",

  loadListings: async () => {
    set({ status: "loading" });
    try {
      // Diiwaangeli URL-kan saxda ah (Haddii aad qortay api.example.com ma shaqaynayo!)
      const res = await fetch(
        "https://dummyjson.com/products/category/groceries?limit=8&select=title,description,category,stock"
      );

      if (!res.ok) throw new Error("Fetch failed");

      const data = await res.json();

      const mapped = data.products.map((product) => ({
        id: String(product.id),
        title: product.title,
        provider: "Community grocer",
        category: "Groceries",
        portions: product.stock,
        description: product.description,
        priority: product.stock < 20 ? "Urgent" : "Standard",
      }));

      set({ listings: mapped, status: "success" });
    } catch (error) {
      set({ status: "error" });
    }
  },
}));