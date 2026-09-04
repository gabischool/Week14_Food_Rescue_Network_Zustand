import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import BoardPage from "./pages/BoardPage.jsx";
import ListingDetailPage from "./pages/ListingDetailPage.jsx";
import { useListingsStore } from "./store/useListingsStore.js";

function App() {
  const loadListings = useListingsStore((state) => state.loadListings);

  useEffect(() => {
    loadListings();
  }, [loadListings]);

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