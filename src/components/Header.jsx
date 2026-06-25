import { Link, useLocation } from "react-router-dom";
import { ShoppingCart, Search, Menu } from "lucide-react";

function Header() {
  const location = useLocation();

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/products", label: "Products" },
    { path: "/about", label: "About" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="navbar-brand">
          Nagul Store
        </Link>

        <div className="navbar-links">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={location.pathname === link.path ? "active" : ""}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="navbar-actions">
          <button className="nav-icon-btn" aria-label="Search products">
            <Search size={20} />
          </button>
          <button className="nav-icon-btn" aria-label="Shopping cart">
            <ShoppingCart size={20} />
            <span className="cart-badge">3</span>
          </button>
          <button className="nav-icon-btn d-md-none" aria-label="Menu" style={{ display: "none" }}>
            <Menu size={20} />
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Header;