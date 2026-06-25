import { ShoppingCart, Menu } from "lucide-react";

function ProductCard({ product }) {
  const { name, price, originalPrice, image, category, badge, rating, reviews } = product;

  return (
    <div className="product-card">
      <div className="product-image-container">
        {badge && <span className={`badge ${badge.toLowerCase()}`}>{badge}</span>}
        <img src={image} alt={name} loading="lazy" />
      </div>
      <div className="product-info">
        <div className="product-category">{category}</div>
        <h3 className="product-title">{name}</h3>
        {(rating !== undefined && reviews !== undefined) && (
          <div className="product-rating">
            ★ {rating} ({reviews})
          </div>
        )}
        <div className="product-price-row">
          <div className="price-container">
            <span className="price">₹{price.toLocaleString("en-IN")}</span>
            {originalPrice && (
              <span className="original-price">₹{originalPrice.toLocaleString("en-IN")}</span>
            )}
          </div>
          <button className="add-to-cart-btn" aria-label="Add to cart">
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;