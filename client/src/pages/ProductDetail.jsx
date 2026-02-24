import { useParams, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { StoreContext } from "../context/StoreContext";
import products from "../data/products";

function ProductDetail() {

  const { id } = useParams();
  const { addToCart } = useContext(StoreContext);
  const navigate = useNavigate(); 

  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return <h2>Product Not Found</h2>;
  }

  return (
    <div className="container mt-5">
      <div className="card p-4">
        <div className="row">
          
          <div className="col-md-4 d-flex justify-content-center">
            <img 
              src={product.image} 
              alt={product.name} 
              style={{ height: "300px", objectFit: "cover" }}
            />
          </div>

          <div className="col-md-8">
            <h2 className="mt-3">{product.name}</h2>
            <h4>₹ {product.price}</h4>
            <p>This is detailed description of the product.</p>

            <button
              className="btn btn-success btn-sm me-2"
              onClick={() => {
                addToCart(product);
                navigate("/cart");
              }}
            >
              Add to Cart
            </button>

          </div>

        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
