import { Link } from "react-router-dom";
import styles from "../Styles/About.module.css";

function About() {
  return (
    <section className={styles.aboutPage}>
      <div className={styles.aboutHero}>
        <span className={styles.eyebrow}>ABOUT SHOPSPHERE</span>

        <h1>
          Your World of Shopping,
          <span> All in One Place.</span>
        </h1>

        <p>
          ShopSphere brings together products across multiple categories, making
          it easier to discover the things you love and enjoy a seamless
          shopping experience.
        </p>

        <Link to="/products" className={styles.shopButton}>
          Explore Products
        </Link>
      </div>

      <div className={styles.aboutContent}>
        <div className={styles.aboutSection}>
          <span>01 — OUR STORY</span>
          <h2>Shopping Made Simple</h2>
          <p>
            ShopSphere was created around a simple idea: shopping should be
            convenient, enjoyable, and accessible. We bring different product
            categories together in one organized shopping experience.
          </p>
        </div>

        <div className={styles.aboutSection}>
          <span>02 — OUR MISSION</span>
          <h2>Making Discovery Easier</h2>
          <p>
            Our goal is to make product discovery simple. Whether you're
            exploring beauty products, furniture, groceries, or electronics,
            ShopSphere helps you find what you're looking for.
          </p>
        </div>

        <div className={styles.aboutSection}>
          <span>03 — WHAT WE OFFER</span>
          <h2>Everything in One Place</h2>
          <p>
            Browse products, explore categories, save your favourites, manage
            your shopping cart, and experience a simple demo checkout process.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
