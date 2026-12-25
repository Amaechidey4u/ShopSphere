import { Link } from "react-router-dom";
import styles from "./Styles/CategoryCard.module.css";

function CategoryCard({ category }) {
  return (
    <Link to={`/category/${category.slug}`} className={styles.categoryCard}>
      <div className={styles.categoryImage}>
        <img src={category.image} alt={category.name} />
      </div>

      <h3>{category.name}</h3>
      <span>Explore Category →</span>
    </Link>
  );
}

export default CategoryCard;
