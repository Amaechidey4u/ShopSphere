import { Link, Navigate } from "react-router-dom";
import styles from "../Styles/OrderSuccess.module.css";

function OrderSuccess() {
  const savedOrder = localStorage.getItem("shopsphere-order");

  if (!savedOrder) {
    return <Navigate to="/" replace />;
  }

  const order = JSON.parse(savedOrder);

  const totalQuantity = order.products.reduce(
    (total, product) => total + product.quantity,
    0,
  );

  const orderReference = new Date(order.orderDate)
    .getTime()
    .toString(36)
    .toUpperCase();

  const orderDate = new Date(order.orderDate).toLocaleString();

  return (
    <section className={styles.successPage}>
      <div className={styles.successCard}>
        <div className={styles.successIcon}>✓</div>

        <span className={styles.successLabel}>ORDER CONFIRMED</span>

        <h1>Thank You for Your Order!</h1>

        <p className={styles.successMessage}>
          Your order has been successfully placed. We appreciate your shopping
          with ShopSphere.
        </p>

        <div className={styles.orderMeta}>
          <div>
            <span>Order Reference</span>
            <strong>SS-{orderReference}</strong>
          </div>

          <div>
            <span>Order Date</span>
            <strong>{orderDate}</strong>
          </div>
        </div>

        <div className={styles.sectionHeading}>
          <h2>Customer Information</h2>
        </div>

        <div className={styles.customerDetails}>
          <div>
            <span>Full Name</span>
            <strong>{order.customer.fullName}</strong>
          </div>

          <div>
            <span>Email Address</span>
            <strong>{order.customer.email}</strong>
          </div>

          <div>
            <span>Phone Number</span>
            <strong>{order.customer.phone}</strong>
          </div>

          <div>
            <span>Delivery Address</span>
            <strong>
              {order.customer.address}, {order.customer.city},{" "}
              {order.customer.country}
            </strong>
          </div>
        </div>

        <div className={styles.sectionHeading}>
          <h2>Ordered Products</h2>
          <span>{totalQuantity} item(s)</span>
        </div>

        <div className={styles.productList}>
          {order.products.map((product) => (
            <div className={styles.productItem} key={product.id}>
              <div className={styles.productInfo}>
                <img src={product.thumbnail} alt={product.title} />

                <div>
                  <h3>{product.title}</h3>
                  <span>Quantity: {product.quantity}</span>
                </div>
              </div>

              <strong>${(product.price * product.quantity).toFixed(2)}</strong>
            </div>
          ))}
        </div>

        <div className={styles.orderTotal}>
          <span>Total Paid</span>
          <strong>${order.total.toFixed(2)}</strong>
        </div>

        <p className={styles.demoMessage}>
          This is a demonstration order. No real payment was processed.
        </p>

        <Link to="/products" className={styles.continueShopping}>
          Continue Shopping
        </Link>
      </div>
    </section>
  );
}

export default OrderSuccess;
