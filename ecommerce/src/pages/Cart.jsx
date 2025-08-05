import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { addToCart, removeFromCart, clearCart } from "../redux/cartSlice";

const Cart = () => {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>🛒 Your Cart</h2>

      {cart.length === 0 ? (
        <p style={styles.empty}>Your cart is empty.</p>
      ) : (
        <div style={styles.cartList}>
          {cart.map((item, index) => (
            <div key={index} style={styles.cartItem}>
              <img src={item.image} alt={item.name} style={styles.image} />
              <div style={styles.details}>
                <div style={styles.headerRow}>
                  <h4 style={styles.title}>{item.name}</h4>
                  <button
                    style={styles.removeBtn}
                    onClick={() => dispatch(removeFromCart(item.id))}
                  >
                    ❌ Remove
                  </button>
                </div>
                <p style={styles.price}>₹{item.price} × {item.qty} = ₹{item.price * item.qty}</p>

                <div style={styles.qtyControls}>
                  <button
                    onClick={() => dispatch(addToCart(item))}
                    style={styles.qtyBtn}
                  >
                    ➕
                  </button>

                  <span style={styles.qty}>{item.qty}</span>

                  <button
                    onClick={() => dispatch(removeFromCart(item.id))}
                    style={styles.qtyBtn}
                  >
                    ➖
                  </button>
                </div>
              </div>
            </div>
          ))}
          <div style={styles.summaryBoxStyled}>
            <div style={styles.totalCard}>
              <h3 style={styles.totalHeading}>🧾 Total Bill</h3>
              <p style={styles.totalValue}>₹{cart.reduce((sum, item) => sum + item.price * item.qty, 0)}</p>
            </div>
            <button style={styles.clearBtn} onClick={() => dispatch(clearCart())}>
              🧹 Clear Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: "40px 20px",
    background: "#f0f4f8",
    minHeight: "100vh",
    fontFamily: "Segoe UI, sans-serif",
  },
  heading: {
    textAlign: "center",
    fontSize: "32px",
    color: "#2c3e50",
    marginBottom: "30px",
  },
  empty: {
    textAlign: "center",
    fontSize: "20px",
    color: "#888",
  },
  cartList: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    maxWidth: "800px",
    margin: "0 auto",
  },
  cartItem: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },
  image: {
    width: "100%",
    height: "180px",
    objectFit: "contain",
    borderRadius: "10px",
  },
  details: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  headerRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: "20px",
    color: "#333",
  },
  price: {
    fontSize: "16px",
    fontWeight: "500",
    color: "#007aff",
  },
  qtyControls: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  qtyBtn: {
    padding: "6px 12px",
    fontSize: "18px",
    border: "none",
    backgroundColor: "#007aff",
    color: "white",
    borderRadius: "6px",
    cursor: "pointer",
  },
  qty: {
    fontSize: "16px",
    fontWeight: "bold",
    color: "#2d2d2d",
  },
  removeBtn: {
    backgroundColor: "#e74c3c",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    padding: "6px 16px",
    cursor: "pointer",
  },
  summaryBoxStyled: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginTop: "40px",
    padding: "20px",
    backgroundColor: "#fff",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    gap: "16px",
  },
  totalCard: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "6px",
  },
  totalHeading: {
    fontSize: "20px",
    color: "#555",
  },
  totalValue: {
    fontSize: "26px",
    fontWeight: "bold",
    color: "#2c3e50",
  },
  clearBtn: {
    padding: "10px 20px",
    backgroundColor: "#555",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
};

export default Cart;
