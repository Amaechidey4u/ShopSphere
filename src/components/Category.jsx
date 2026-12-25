import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import ProductCard from "./ProductCard";
import styles from "./Styles/Products.module.css";

function Category() {
  const { category } = useParams();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchCategoryProducts() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://dummyjson.com/products/category/${category}`,
        );

        if (!response.ok) {
          throw new Error("Failed to load category products.");
        }

        const data = await response.json();

        setProducts(data.products);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchCategoryProducts();
  }, [category]);

  if (loading) {
    return (
      <section className={styles.productsPage}>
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
        <h1>{category.charAt(0).toUpperCase() + category.slice(1)}</h1>

        <p>Explore products in this category.</p>
      </div>

      {products.length > 0 ? (
        <div className={styles.productsGrid}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p>No products found in this category.</p>
      )}
    </section>
  );
}

export default Category;
