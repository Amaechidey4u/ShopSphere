import { Link } from "react-router-dom";
import styles from "../Styles/Home.module.css";
import CategoryCard from "../CategoryCard";
import ProductCard from "../ProductCard";
import { categories } from "../Utils/categories";
import useProducts from "../Hooks/useProducts";

function Home() {
  const { products, loading, error } = useProducts();

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>DISCOVER YOUR NEXT FAVORITE</span>

          <h1>
            Everything You Love,
            <span> All in One Place.</span>
          </h1>

          <p>
            Explore a world of products, discover something new, and enjoy a
            shopping experience designed around you.
          </p>

          <div className={styles.heroActions}>
            <Link to="/products" className={styles.shopButton}>
              Explore Products
            </Link>

            <Link to="/about" className={styles.aboutButton}>
              Learn More
            </Link>
          </div>
        </div>

        <div className={styles.heroImage}>{/* Hero image goes here */}</div>
      </section>

      {/* CATEGORY SECTION */}
      <section className={styles.categoriesSection}>
        <div className={styles.sectionHeading}>
          <span>EXPLORE OUR COLLECTION</span>
          <h2>Shop by Category</h2>
          <p>Find exactly what you're looking for.</p>
        </div>

        <div className={styles.categoriesGrid}>
          {categories.map((category) => (
            <CategoryCard key={category.slug} category={category} />
          ))}
        </div>
      </section>

      <section className={styles.featuredSection}>
        <div className={styles.sectionHeading}>
          <span>HANDPICKED FOR YOU</span>
          <h2>Featured Products</h2>
          <p>Discover some of our popular picks.</p>
        </div>

        <div className={styles.productsGrid}>
          {loading &&
            Array.from({ length: 4 }).map((_, index) => (
              <div className={styles.skeletonCard} key={index}>
                <div className={styles.skeletonImage}></div>

                <div className={styles.skeletonInfo}>
                  <div className={styles.skeletonTitle}></div>
                  <div className={styles.skeletonPrice}></div>
                  <div className={styles.skeletonButton}></div>
                </div>
              </div>
            ))}

          {error && <p>{error}</p>}

          {!loading &&
            !error &&
            products
              .slice(0, 4)
              .map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
        </div>
      </section>
    </>
  );
}

export default Home;
