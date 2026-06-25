import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import products from "../data/products";

function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div>
      <section className="hero">
        <div className="container">
          <h1>Find Your Next <span className="text-primary">Device</span></h1>
          <p>Shop our latest collection of premium laptops, smartphones, and accessories at the best prices.</p>
          <div>
            <Link to="/products" className="btn-primary">Shop Now</Link>
            <Link to="/about" className="btn-outline">Learn More</Link>
          </div>
        </div>
      </section>

      <section className="products-section">
        <div className="container">
          <h2 className="section-title">Featured Products</h2>
          <p className="section-subtitle">Our top picks for you</p>
          <div className="products-grid">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;