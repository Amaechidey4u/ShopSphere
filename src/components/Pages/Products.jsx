import { useState } from "react";
import { categories } from "../Utils/categories";
import useProducts from "../Hooks/useProducts";
import ProductCard from "../ProductCard";
import styles from "../Styles/Products.module.css";

function Products() {
  const { products, loading, error } = useProducts();

  const [searchTerm, setSearchTerm] = useState("");

  const [selectedCategory, setSelectedCategory] = useState("all");

  const [sortOrder, setSortOrder] = useState("default");

  const categoryOptions = [
    { name: "All Products", slug: "all" },
    ...categories,
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOrder === "low-to-high") {
      return a.price - b.price;
    }

    if (sortOrder === "high-to-low") {
      return b.price - a.price;
    }

    return 0;
  });

  return (
    <section className={styles.productsPage}>
      <div className={styles.pageHeading}>
        <span>OUR COLLECTION</span>
        <h1>Explore All Products</h1>
        <p>Find something you'll love from our collection.</p>
      </div>

      <div className={styles.searchContainer}>
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </div>

      <div className={styles.categoryFilters}>
        {categoryOptions.map((category) => (
          <button
            key={category.slug}
            onClick={() => setSelectedCategory(category.slug)}
            className={
              selectedCategory === category.slug ? styles.activeCategory : ""
            }
          >
            {category.name}
          </button>
        ))}
      </div>

      <div className={styles.sortContainer}>
        <label htmlFor="sort">Sort by price:</label>

        <select
          id="sort"
          value={sortOrder}
          onChange={(event) => setSortOrder(event.target.value)}
        >
          <option value="default">Default</option>
          <option value="low-to-high">Price: Low to High</option>
          <option value="high-to-low">Price: High to Low</option>
        </select>
      </div>

      {loading && (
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
      )}

      {error && <p>{error}</p>}

      {!loading && !error && (
        <div className={styles.productsGrid}>
          {filteredProducts.length > 0 ? (
            sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <p>No products found.</p>
          )}
        </div>
      )}
    </section>
  );
}

export default Products;
