import { useListingsStore } from "../store/useListingsStore.js";
import FoodListingCard from "./FoodListingCard.jsx";

// Map the fetched listings into cards.
function FoodListingList({ listings }) {

  const increase = useListingsStore((state) => state.increase)
   const decrease = useListingsStore((state) => state.decrease)
    const count = useListingsStore((state) => state.count)
    
  return (
    <div className="board-grid">
      {listings.map((listing) => (
        <FoodListingCard key={listing.id} listing={listing} />
      ))}
    </div>
  );
}

export default FoodListingList;
