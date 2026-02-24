import { useContext } from "react";
import { StoreContext } from "../context/StoreContext";

function Wishlist() {
  const { wishlist, removeFromWishlist } = useContext(StoreContext);

  return (
    <div>
      <h2>Wishlist</h2>

      {wishlist.map(item => (
        <div key={item.id} className="d-flex justify-content-between mb-2">
          <span>{item.name}</span>
          <span>₹ {item.price}</span>
          <button className="btn btn-sm btn-danger"
            onClick={() => removeFromWishlist(item.id)}>
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}

export default Wishlist;
