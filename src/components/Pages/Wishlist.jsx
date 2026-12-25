import { Link } from "react-router-dom";

import { useWishlist } from "../Context/useWishlist";
import ProductCard from "../ProductCard";
import styles from "../Styles/Wishlist.module.css";

function Wishlist() {
  const { wishlistItems } = useWishlist();

  if (wishlistItems.length === 0) {
    return (
      <section className={styles.emptyWishlist}>
        <h1>Your Wishlist Is Empty</h1>
        <p>Save products you love and find them here later.</p>

        <Link to="/products">Explore Products</Link>
      </section>
    );
  }

  return (
    <section className={styles.wishlistPage}>
      <div className={styles.pageHeading}>
        <span>YOUR PERSONAL COLLECTION</span>
        <h1>My Wishlist</h1>
        <p>{wishlistItems.length} saved products</p>
      </div>

      <div className={styles.wishlistGrid}>
        {wishlistItems.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default Wishlist;
