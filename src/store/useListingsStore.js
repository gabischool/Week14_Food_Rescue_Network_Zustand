import { create } from "zustand";
// YOUR JOB: write the loadListings action, then read the store from the
// components (no props). The state is given.
export const useListingsStore = create((set) => ({
  // ---- state (given) ----
  listings: [],
  status: "loading", // "loading" | "success" | "error"

  // ---- action: YOUR JOB ----
  // Add loadListings here: move the fetch out of App.jsx's useEffect into this
  // function, and use set({ ... }) in place of setListings / setStatus.

// We will create a function that uses fetch to call api 
  loadListings: async () => { 
      // Before starting anything, when we call this function, set  status the  to loading
    set({ status: "loading"})

     // use TRY CATCH to call the api 
     try{
       const res= await fetch("https://dummyjson.com/products/category/groceries?limit=8&select=title,description,category,stock")
       const  data= await res.json()
       set({listings:data.products, status: "success"})
     }catch (error){
      set({status: "error"})

     }

    
   },
}));
