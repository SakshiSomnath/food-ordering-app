import React from "react";

export default function Cart({ cart, removeFromCart, total, styles }) {
  return (
    <div style={styles.panel}>
      <h2 style={{ textAlign: "right", color: "green" }}>🛒 Your Cart</h2>

      {cart.map((item, index) => (
        <div
          key={index}
          style={{
            display: "flex",
            justifyContent: "space-between",
            margin: "12px 0"
          }}
        >
          <span>{item.name} - ₹{item.price}</span>
          <button onClick={() => removeFromCart(index)}>Remove</button>
        </div>
      ))}

      <h3 style={{ textAlign: "right", color: "green" }}>
        Total: ₹{total}
      </h3>
    </div>
  );
}