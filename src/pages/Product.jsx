import { useState } from "react";
import ProductCard from "../components/ProductCard";
import products from "../data/products";

function Product() {
  const [activeFilter, setActiveFilter] = useState("All");

  const categories = ["All", "Laptops", "Smartphones", "Audio", "Wearables", "Accessories"];

  const filteredProducts =
    activeFilter === "All"
      ? products
      : products.filter((p) => p.category === activeFilter);

  return (
    <div className="container">
      <div className="page-header">
        <h1 style={{ textAlign: "center" }}>Our Products</h1>
      </div>

      <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginBottom: "40px", flexWrap: "wrap" }}>
        {categories.map((cat) => (
          <button
            key={cat}
            style={{
              padding: "8px 16px",
              border: "1px solid var(--border)",
              borderRadius: "20px",
              backgroundColor: activeFilter === cat ? "var(--primary)" : "white",
              color: activeFilter === cat ? "white" : "var(--text-main)",
            }}
            onClick={() => setActiveFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="products-grid" style={{ marginBottom: "60px" }}>
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p style={{ textAlign: "center", color: "var(--text-muted)", padding: "60px 0" }}>
          No products found in this category.
        </p>
      )}
    </div>
  );
}

export default Product;