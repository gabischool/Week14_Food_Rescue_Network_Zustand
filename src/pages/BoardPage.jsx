import FoodListingList from "../components/FoodListingList.jsx";
import { useListingsStore } from "../store/useListingsStore.js"
// TODO: read from the store instead of props.
// import { useListingsStore } from "../store/useListingsStore.js";

// Right now this page receives `listings` and `status` as PROPS from App.
// Refactor it to read them from the store instead:
//   1. Remove the { listings, status } props from the line below.
//   2. Add:  const listings = useListingsStore((state) => state.listings);
//            const status   = useListingsStore((state) => state.status);
function BoardPage() {

  const listings = useListingsStore((state) => state.listings);
  const status   = useListingsStore((state) => state.status);
console.log(status, listings)
  return (
    <div className="board">
      <header className="board-header">
        <p className="board-eyebrow">Community Board</p>
        <h1 className="board-title">Food Rescue Network</h1>
        <p className="board-subtitle">Surplus food from local providers. Click a listing to see its details.</p>
      </header>

      {status === "loading" && <p className="board-state">Loading listings…</p>}
      {status === "error" && <p className="board-state">Sorry — we couldn't load the listings.</p>}
      {status === "success" && <FoodListingList listings={listings} />}
    </div>
  );
}

export default BoardPage;
