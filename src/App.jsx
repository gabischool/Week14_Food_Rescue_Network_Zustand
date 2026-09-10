import {  useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import BoardPage from "./pages/BoardPage.jsx";
import ListingDetailPage from "./pages/ListingDetailPage.jsx";
import { useListingsStore } from "./store/useListingsStore.js";




// This app WORKS right now — but by prop-drilling: App fetches the listings and
// hands them to both pages as props. Your job is to move all of this into a
// Zustand store so nothing has to be passed down.
//
// Refactor checklist (see README):
//   1. Finish the store in src/store/useListingsStore.js (write loadListings).
//   2. Call loadListings() once here, then read the store in BoardPage and
//      ListingDetailPage with a selector.
//   3. Delete the fetch, the state, and the props BELOW — App should end up
//      holding nothing.
function App() {

const loadListings = useListingsStore((state) => state.loadListings)

  

  useEffect(() => {
    
    loadListings();
  }, []);


 


  return (
    <div className="app">
      <Navbar />

    

      <Routes>
      


      <Route path="/" element={<BoardPage />} />
      <Route path="/listings/:listingId" element={<ListingDetailPage />} />

        
      </Routes>
      
      

      <footer className="board-footer">
        Food Rescue Network is a classroom prototype for learning React. It isn&apos;t a real
        food-sharing service — all listings are fictional.
      </footer>
    </div>
  );
}

export default App;
