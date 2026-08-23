import { create } from "zustand";

// YOUR JOB: write the loadListings action, then read the store from the
// components (no props). The state is given.
export const useListingsStore = create((set) => ({
  // ---- state (given) ----
  listings: [],
  status: "loading", // "loading" | "success" | "error"


  loadListings:  async () => {
  
    try{
  const response = await fetch("https://dummyjson.com/products/category/groceries?limit=8&select=title,description,category,stock")
  const data = await response.json()
  const mapped = data.products.map((product ) => {

   return{

    id: String(product.id),
    title: product.title,
    provider: "Community grocer",
    category: "Groceries",
    portions: product.stock,
    description: product.description,
    priority: product.stock <20 ? "Urgent" : "Standard",


   };

  });
   
   set({listings: mapped, status: "success"});

   }catch(error){
   set({status: "error"});
}
},
  // ---- action: YOUR JOB ----
  // Add loadListings here: move the fetch out of App.jsx's useEffect into this
  // function, and use set({ ... }) in place of setListings / setStatus.
  // loadListings: async () => { ... },
}));
