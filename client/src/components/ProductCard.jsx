import { useContext } from "react";
import { StoreContext } from "../context/StoreContext";
import { Link, useNavigate } from "react-router-dom";
import "./css/style.css";

function ProductCard({ product }) {
  const { addToCart, addToWishlist } = useContext(StoreContext);
  const navigate = useNavigate(); // ✅ Hook always on top level

  return (
    <div className="card h-100">
      <img src={product.image} className="card-img-top" alt={product.name} />
      <div className="card-body">
        <h5>{product.name}</h5>
        <p>₹ {product.price}</p>

        <Link
          to={`/product/${product.id}`}
          className="btn btn-primary btn-sm me-2"
        >
          View
        </Link>

        <button
          className="btn btn-success btn-sm me-2"
          onClick={() => {
            addToCart(product);
            navigate("/cart"); // ✅ now works properly
          }}
        >
          Add to Cart
        </button>

        <button
          className="btn btn-outline-danger btn-sm"
          onClick={() => addToWishlist(product)}
        >
          Wishlist
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
