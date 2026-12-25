import { Link } from "react-router-dom";
import { useWishlist } from "./Context/useWishlist";
import styles from "./Styles/ProductCard.module.css";

function ProductCard({ product }) {
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const saved = isInWishlist(product.id);

  const toggleWishlist = () => {
    if (saved) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };
  return (
    <article className={styles.productCard}>
      <button
        type="button"
        className={`${styles.wishlistButton} ${
          saved ? styles.wishlistActive : ""
        }`}
        onClick={toggleWishlist}
        aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
        aria-pressed={saved}
      >
        {saved ? "♥" : "♡"}
      </button>

      <Link to={`/products/${product.id}`}>
        <div className={styles.productImage}>
          <img src={product.thumbnail} alt={product.title} />{" "}
        </div>
      </Link>

      <div className={styles.productInfo}>
        <h3>{product.title}</h3>

        <p className={styles.productPrice}>${product.price}</p>

        <Link to={`/products/${product.id}`} className={styles.viewButton}>
          View Product
        </Link>
      </div>
    </article>
  );
}

export default ProductCard;
