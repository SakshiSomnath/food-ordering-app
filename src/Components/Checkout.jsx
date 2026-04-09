import React from "react";

export default function Checkout({ total, styles }) {
  return (
    <div style={{ ...styles.panel, textAlign: "center" }}>
      <h2>✅ Checkout</h2>
      <p>Total Amount: ₹{total}</p>
      <button style={{ ...styles.button, background: "green" }}>
        Place Order
      </button>
    </div>
  );
}