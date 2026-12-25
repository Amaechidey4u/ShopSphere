import { useMemo } from "react";
import { Link } from "react-router-dom";

import useProducts from "../Hooks/useProducts";
import ProductCard from "../ProductCard";
import styles from "../Styles/Products.module.css";

function NewArrivals() {
  const { products, loading, error } = useProducts();

  const newArrivals = useMemo(() => {
    return [...products].sort((a, b) => b.id - a.id).slice(0, 8);
  }, [products]);

  if (loading) {
    return (
      <section className={styles.productsPage}>
        <div className={styles.productsHeader}>
          <span>JUST ADDED</span>
          <h1>New Arrivals</h1>
          <p>Discover our latest additions and find something you'll love.</p>
        </div>

        <div className={styles.productsGrid}>
          {Array.from({ length: 8 }).map((_, index) => (
            <div className={styles.skeletonCard} key={index}>
              <div className={styles.skeletonImage}></div>

              <div className={styles.skeletonInfo}>
                <div className={styles.skeletonTitle}></div>
                <div className={styles.skeletonPrice}></div>
                <div className={styles.skeletonButton}></div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <section className={styles.productsPage}>
      <div className={styles.productsHeader}>
        <span>JUST ADDED</span>
        <h1>New Arrivals</h1>
        <p>Discover our latest additions and find something you'll love.</p>
      </div>

      <div className={styles.productsGrid}>
        {newArrivals.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div>
        <Link to="/products">Explore All Products →</Link>
      </div>
    </section>
  );
}

export default NewArrivals;
