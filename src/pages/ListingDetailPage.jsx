  import { useParams, Link } from "react-router-dom";
 import { useListingsStore } from "../store/useListingsStore.js";
// TODO: read from the store instead of props.
//

// Same refactor as the board: this page gets `listings` and `status` as PROPS
// today. Read them from the store instead:
//   1. Remove the { listings, status } props from the line below.
//   2. Add:  const listings = useListingsStore((state) => state.listings);
//            const status   = useListingsStore((state) => state.status);
// Everything else (useParams + the loading → not-found → record guards) stays.
function ListingDetailPage(){
 const listings = useListingsStore((state) => state.listings);
 const status   = useListingsStore((state) => state.status);
  const { listingId } = useParams();

//   console.log("listingId:", listingId, "| type:", typeof listingId);
// console.log("listings:", listings);
// console.log("ids:", listings.map((item) => `${item.id} (${typeof item.id})`));
  if (status === "loading") {


    return (
      <main className="detail">
        <p className="board-state">Loading…</p>
      </main>
    );
  };

  const listing = listings.find((item) => String(item.id) === listingId);

  if (!listing) {
    return (
      <main className="detail">
        <p className="board-state">
          We couldn't find that listing. <Link to="/" className="nav-link">Back to the board</Link>
        </p>
      </main>
    );
  }

  const isUrgent = listing.priority === "Urgent";

  return (
    <main className="detail">
      <Link to="/" className="nav-link">← Back to the board</Link>

      <article className="detail-card">
        <div className="badge-row">
          <span className="badge badge--category">{listing.category}</span>
          <span className={isUrgent ? "badge badge--urgent" : "badge"}>{listing.priority}</span>
        </div>

        <h1>{listing.title}</h1>
        <p className="detail-provider">Shared by {listing.provider}</p>
        <p className="detail-description">{listing.description}</p>

        <dl className="detail-facts">
          <div><dt>Portions</dt><dd>{listing.portions}</dd></div>
          <div><dt>Category</dt><dd>{listing.category}</dd></div>
          <div><dt>Priority</dt><dd>{listing.priority}</dd></div>
        </dl>
      </article>
    </main>
  );
}
export default ListingDetailPage

