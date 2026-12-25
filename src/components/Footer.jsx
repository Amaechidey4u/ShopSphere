import { Link } from "react-router-dom";
import styles from "./Styles/Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        <div className={styles.footerBrand}>
          <Link to="/" className={styles.logo}>
            ShopSphere<span>.</span>
          </Link>

          <p>
            Your world of shopping, all in one place. Discover quality products
            and enjoy a seamless shopping experience.
          </p>
        </div>

        <div className={styles.footerLinks}>
          <div className={styles.footerColumn}>
            <h3>Explore</h3>
            <Link to="/">Home</Link>
            <Link to="/products">Shop</Link>
            <Link to="/about">About Us</Link>
          </div>

          <div className={styles.footerColumn}>
            <h3>Shopping</h3>
            <Link to="/products">All Products</Link>
            <Link to="/wishlist">Wishlist</Link>
            <Link to="/cart">Shopping Cart</Link>
          </div>

          <div className={styles.footerColumn}>
            <h3>Support</h3>
            <Link to="/about">Contact Us</Link>
            <Link to="/about">FAQs</Link>
          </div>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <p>© {new Date().getFullYear()} ShopSphere. All rights reserved.</p>

        <p>Designed with passion.</p>
      </div>
    </footer>
  );
}

export default Footer;
