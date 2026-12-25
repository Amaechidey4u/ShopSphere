import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useCart } from "./Context/useCart";
import { useWishlist } from "./Context/useWishlist";
import styles from "./Styles/Navbar.module.css";
import LOGO from "../assets/SP LOGO.jpg";

function Navbar() {
  const { wishlistItems } = useWishlist();
  const { cartItems } = useCart();

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className={styles.navBar}>
      <div className={styles.navContainer}>
        <NavLink to="/" className={styles.logo} onClick={closeMenu}>
          <img src={LOGO} alt="" />
        </NavLink>

        <nav className={`${styles.navLinks} ${menuOpen ? styles.open : ""}`}>
          <NavLink to="/" onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/products" onClick={closeMenu}>
            Shop
          </NavLink>

          <NavLink to="/products" onClick={closeMenu}>
            Categories
          </NavLink>

          <NavLink to="/new-arrivals" onClick={closeMenu}>
            New Arrivals
          </NavLink>

          <NavLink to="/about" onClick={closeMenu}>
            About
          </NavLink>
        </nav>

        <div className={styles.navActions}>
          <NavLink to="/products" aria-label="Search products">
            Search
          </NavLink>

          <NavLink
            to="/wishlist"
            className={styles.wishlistLink}
            aria-label={`Wishlist, ${wishlistItems.length} saved products`}
          >
            Wishlist
            {wishlistItems.length > 0 && (
              <span className={styles.wishlistBadge}>
                {wishlistItems.length}
              </span>
            )}
          </NavLink>

          <NavLink
            to="/cart"
            className={styles.cartLink}
            aria-label={`Shopping cart, ${cartCount} items`}
          >
            Cart
            {cartCount > 0 && (
              <span className={styles.cartBadge}>{cartCount}</span>
            )}
          </NavLink>
        </div>

        <button
          className={styles.menuToggle}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
