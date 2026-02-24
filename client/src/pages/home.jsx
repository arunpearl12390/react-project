
import ProductCard from "../components/ProductCard";
import products from "../data/products";

function Home() {
  return (
    <div className="container mt-5">
      <div className="row">
        {products.map(product => (
          <div className="col-md-4 mb-4" key={product.id}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
