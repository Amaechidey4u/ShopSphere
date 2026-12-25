import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useCart } from "../Context/useCart";
import styles from "../Styles/Checkout.module.css";

function Checkout() {
  const { cartItems, clearCart } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    country: "",
  });

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (cartItems.length === 0) {
      return;
    }

    const order = {
      customer: formData,
      products: cartItems,
      total: totalPrice,
      orderDate: new Date().toISOString(),
    };

    localStorage.setItem("shopsphere-order", JSON.stringify(order));

    clearCart();

    navigate("/order-success");
  };

  if (cartItems.length === 0) {
    return (
      <section className={styles.emptyCheckout}>
        <div className={styles.emptyIcon}>🛍️</div>
        <h1>Your Cart Is Empty</h1>
        <p>Add some products before proceeding to checkout.</p>
        <Link to="/products">Explore Products</Link>
      </section>
    );
  }

  return (
    <section className={styles.checkoutPage}>
      <div className={styles.checkoutHeading}>
        <span>ALMOST THERE</span>
        <h1>Checkout</h1>
        <p>Complete your delivery information below.</p>
      </div>

      <div className={styles.checkoutLayout}>
        <form className={styles.checkoutForm} onSubmit={handleSubmit}>
          <h2>Delivery Information</h2>

          <div className={styles.formGroup}>
            <label htmlFor="fullName">Full Name</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              autoComplete="name"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="phone">Phone Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              autoComplete="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="address">Delivery Address</label>
            <textarea
              id="address"
              name="address"
              autoComplete="street-address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter your delivery address"
              required
            />
          </div>

          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label htmlFor="city">City</label>
              <input
                type="text"
                id="city"
                name="city"
                autoComplete="address-level2"
                value={formData.city}
                onChange={handleChange}
                placeholder="Enter your city"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="country">Country</label>
              <input
                type="text"
                id="country"
                name="country"
                autoComplete="country-name"
                value={formData.country}
                onChange={handleChange}
                placeholder="Enter your country"
                required
              />
            </div>
          </div>

          <div className={styles.demoNotice}>
            <strong>Demo Checkout</strong>
            <p>
              This is a simulated checkout experience. No real payment will be
              processed.
            </p>
          </div>

          <button type="submit">Place Order</button>
        </form>

        <aside className={styles.orderSummary}>
          <h2>Order Summary</h2>

          <p className={styles.itemCount}>
            {totalQuantity} item(s) in your order
          </p>

          <div className={styles.orderItems}>
            {cartItems.map((item) => (
              <div className={styles.orderItem} key={item.id}>
                <div className={styles.orderItemInfo}>
                  <img src={item.thumbnail} alt={item.title} />

                  <div>
                    <h3>{item.title}</h3>
                    <span>Quantity: {item.quantity}</span>
                  </div>
                </div>

                <strong>${(item.price * item.quantity).toFixed(2)}</strong>
              </div>
            ))}
          </div>

          <div className={styles.summaryBreakdown}>
            <div className={styles.summaryRow}>
              <span>Subtotal</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>

            <div className={styles.summaryRow}>
              <span>Shipping</span>
              <span className={styles.freeShipping}>Free</span>
            </div>
          </div>

          <div className={styles.orderTotal}>
            <span>Total</span>
            <strong>${totalPrice.toFixed(2)}</strong>
          </div>

          <p className={styles.summaryNote}>
            Your order details will be saved locally for this demo.
          </p>
        </aside>
      </div>
    </section>
  );
}

export default Checkout;
