import { Link } from "react-router-dom";
import { useCart } from "../Context/useCart";

import styles from "../Styles/Cart.module.css";

function Cart() {
  const { cartItems, increaseQuantity, decreaseQuantity, removeFromCart } =
    useCart();

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  if (cartItems.length === 0) {
    return (
      <section className={styles.emptyCart}>
        <div className={styles.emptyCartIcon}>🛍️</div>
        <h1>Your Cart Is Empty</h1>
        <p>
          Looks like you haven't added anything to your cart yet. Explore our
          collection and find something you'll love.
        </p>
        <Link to="/products">Start Shopping</Link>
      </section>
    );
  }

  return (
    <section className={styles.cartPage}>
      <div className={styles.cartHeading}>
        <div>
          <span>YOUR SHOPPING BAG</span>
          <h1>Shopping Cart</h1>
          <p>You have {cartItems.length} product(s) in your cart.</p>
        </div>

        <Link to="/products" className={styles.continueShopping}>
          Continue Shopping
        </Link>
      </div>

      <div className={styles.cartLayout}>
        <div className={styles.cartItems}>
          {cartItems.map((item) => (
            <div className={styles.cartItem} key={item.id}>
              <img src={item.thumbnail} alt={item.title} />

              <div className={styles.itemInfo}>
                <h3>{item.title}</h3>

                <p className={styles.itemPrice}>${item.price.toFixed(2)}</p>

                <div className={styles.quantityControls}>
                  <button
                    type="button"
                    onClick={() => decreaseQuantity(item.id)}
                    aria-label={`Decrease quantity of ${item.title}`}
                    disabled={item.quantity <= 1}
                  >
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    type="button"
                    onClick={() => increaseQuantity(item.id)}
                    aria-label={`Increase quantity of ${item.title}`}
                  >
                    +
                  </button>
                </div>

                <p className={styles.itemSubtotal}>
                  Subtotal: ${(item.price * item.quantity).toFixed(2)}
                </p>

                <button
                  type="button"
                  className={styles.removeButton}
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove item
                </button>
              </div>
            </div>
          ))}
        </div>

        <aside className={styles.cartSummary}>
          <h2>Order Summary</h2>

          <div className={styles.summaryRow}>
            <span>Products</span>
            <span>{cartItems.length}</span>
          </div>

          <div className={styles.summaryRow}>
            <span>Subtotal</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>

          <div className={styles.summaryRow}>
            <span>Shipping</span>
            <span className={styles.freeShipping}>Free</span>
          </div>

          <div className={styles.summaryTotal}>
            <span>Total</span>
            <strong>${totalPrice.toFixed(2)}</strong>
          </div>

          <p className={styles.summaryNote}>
            Shipping costs are currently covered by ShopSphere.
          </p>

          <Link to="/checkout" className={styles.checkoutButton}>
            Proceed to Checkout
          </Link>
        </aside>
      </div>
    </section>
  );
}

export default Cart;
