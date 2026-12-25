import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../Context/useCart";

import styles from "../Styles/ProductDetails.module.css";

function ProductDetails() {
  const { addToCart } = useCart();
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`https://dummyjson.com/products/${id}`);

        if (!response.ok) {
          throw new Error("Product not found");
        }

        const data = await response.json();

        setProduct(data);
        setSelectedImage(data.images?.[0] || data.thumbnail);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <section className={styles.detailsPage}>
        <div className={styles.productDetails}>
          <div className={styles.skeletonGallery}>
            <div className={styles.skeletonMainImage}></div>

            <div className={styles.skeletonThumbnails}>
              {Array.from({ length: 4 }).map((_, index) => (
                <div className={styles.skeletonThumbnail} key={index}></div>
              ))}
            </div>
          </div>

          <div className={styles.skeletonProductInfo}>
            <div className={styles.skeletonCategory}></div>
            <div className={styles.skeletonProductTitle}></div>
            <div className={styles.skeletonRating}></div>
            <div className={styles.skeletonProductPrice}></div>
            <div className={styles.skeletonDescription}></div>
            <div className={styles.skeletonDescription}></div>

            <div className={styles.skeletonMeta}>
              {Array.from({ length: 6 }).map((_, index) => (
                <div className={styles.skeletonMetaLine} key={index}></div>
              ))}
            </div>

            <div className={styles.skeletonDiscount}></div>
            <div className={styles.skeletonCartButton}></div>
          </div>
        </div>
      </section>
    );
  }
  if (error) return <p>{error}</p>;

  const productImages =
    product.images?.length > 0 ? product.images : [product.thumbnail];

  return (
    <section className={styles.detailsPage}>
      <div className={styles.productDetails}>
        <div className={styles.imageGallery}>
          <div className={styles.mainImage}>
            <img src={selectedImage || product.thumbnail} alt={product.title} />
          </div>

          <div className={styles.thumbnailGallery}>
            {productImages.map((image, index) => (
              <button
                key={index}
                type="button"
                className={
                  selectedImage === image
                    ? styles.activeThumbnail
                    : styles.thumbnail
                }
                onClick={() => setSelectedImage(image)}
                aria-label={`View product image ${index + 1}`}
                aria-pressed={selectedImage === image}
              >
                <img src={image} alt={`${product.title} ${index + 1}`} />
              </button>
            ))}
          </div>
        </div>

        <div className={styles.productInfo}>
          <span className={styles.category}>{product.category}</span>

          <h1>{product.title}</h1>

          <p className={styles.rating}>⭐ {product.rating} / 5</p>

          <h2>${product.price}</h2>

          <p className={styles.description}>{product.description}</p>

          <div className={styles.productMeta}>
            <p>
              <strong>Brand:</strong> {product.brand || "Not specified"}
            </p>

            <p>
              <strong>Availability:</strong> {product.availabilityStatus}
            </p>

            <p>
              <strong>Stock:</strong> {product.stock} units
            </p>

            <p>
              <strong>Shipping:</strong> {product.shippingInformation}
            </p>

            <p>
              <strong>Warranty:</strong> {product.warrantyInformation}
            </p>

            <p>
              <strong>Return Policy:</strong> {product.returnPolicy}
            </p>
          </div>

          <div className={styles.discountInfo}>
            <span>{product.discountPercentage.toFixed(1)}% OFF</span>
          </div>

          <button
            className={styles.addToCart}
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
