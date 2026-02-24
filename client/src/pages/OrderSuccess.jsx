import { Link } from "react-router-dom";

function OrderSuccess() {
  return (
    <div className="container text-center mt-5">
      <div className="card p-5 shadow">
        <h1 className="text-success">✅ Order Placed Successfully!</h1>
        <p className="mt-3">Thank you for your purchase.</p>
        <Link to="/" className="btn btn-primary mt-3">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

export default OrderSuccess;
