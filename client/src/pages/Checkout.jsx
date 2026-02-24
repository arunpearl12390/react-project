import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { StoreContext } from "../context/StoreContext";

function Checkout() {
  const { cart, totalPrice, increaseQty, decreaseQty, clearCart } =
    useContext(StoreContext);

  const navigate = useNavigate();

  // ✅ Handle Order Function
  const handleOrder = () => {
    clearCart();            // Cart empty
    navigate("/order-success");  // Success Page
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Checkout</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.id}
              className="d-flex justify-content-between align-items-center border-bottom py-3"
            >
              {/* Left Side */}
              <div className="d-flex align-items-center">
                <img
                  src={item.image}
                  alt={item.name}
                  width="70"
                  height="70"
                  style={{ objectFit: "cover" }}
                  className="me-3"
                />

                <div>
                  <h6 className="mb-1">{item.name}</h6>
                  <p className="mb-1">₹ {item.price}</p>

                  {/* Quantity Controls */}
                  <div className="d-flex align-items-center">
                    <button
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() => decreaseQty(item.id)}
                    >
                      -
                    </button>

                    <span className="mx-3 fw-bold">
                      {item.quantity}
                    </span>

                    <button
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() => increaseQty(item.id)}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Side */}
              <h6>
                ₹ {item.price * item.quantity}
              </h6>
            </div>
          ))}

          <div className="text-end mt-4">
            <h5>Total Amount: ₹ {totalPrice}</h5>

            <button 
              className="btn btn-success mt-4"
              onClick={handleOrder}
            >
              Place Order
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Checkout;
