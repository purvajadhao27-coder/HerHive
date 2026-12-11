
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./navbar.css";

function Navbar() {
  // Control mobile menu open and close
  const [menuOpen, setMenuOpen] = useState(false);

  // Close menu after clicking a link
  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <div className="announcement">
        FREE SHIPPING ON ORDERS ABOVE ₹999
      </div>

      <nav className="navbar">
        <Link to="/" className="logo" onClick={closeMenu}>
          ❧ HerHive
          <small>YOUR STYLE. YOUR STORY.</small>
        </Link>

        {/* Three-line menu button */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <i className="bi bi-list"></i>
        </button>

        {/* Navigation links */}
        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <Link to="/" onClick={closeMenu}>Home</Link>
          <Link to="/products" onClick={closeMenu}>Shop</Link>
          <Link to="/about" onClick={closeMenu}>About</Link>
          <Link to="/contact" onClick={closeMenu}>Contact</Link>
          <Link to="/wishlist" onClick={closeMenu}>♡ Wishlist</Link>
          <Link to="/cart" onClick={closeMenu}>🛍 Cart</Link>
          <Link to="/signin" onClick={closeMenu}>Sign In</Link>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
