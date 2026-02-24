import { useContext } from "react";
import { StoreContext } from "../context/StoreContext";
import { Link, useNavigate } from "react-router-dom";

function Cart() {
  const { cart, removeFromCart, totalPrice } = useContext(StoreContext);
  const navigate = useNavigate();

  return (
    <div className="container mt-4">
      <h2>Shopping Cart</h2>

      {cart.map(item => (
        <div key={item.id} className="d-flex justify-content-between align-items-center mb-2">
          <img src={item.image} alt={item.name} width="60" />
          <span>{item.name}</span>
          <span>₹ {item.price}</span>
          <button
            className="btn btn-sm btn-danger"
            onClick={() => removeFromCart(item.id)}
          >
            Remove
          </button>
        </div>
      ))}

      <hr />
      <h5>Total: ₹ {totalPrice}</h5>

      {cart.length > 0 && (
        <div className="text-end mt-3">
          <button
            className="btn btn-success"
            onClick={() => navigate("/checkout")}
          >
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  );
}


export default Cart;
