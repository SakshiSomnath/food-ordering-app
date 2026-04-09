import React from "react";
import { menu } from "../Data/menu";
import PropTypes from "prop-types";

export default function Home({ cart, addToCart, styles }) {
  return (
    <div style={styles.grid}>
      {menu.map((item) => {
        const isAdded = cart.some((c) => c.id === item.id);

        return (
          <div key={item.id} style={styles.card}>
            <img src={item.image} alt={item.name} style={styles.img} />

            <div style={styles.cardBody}>
              <h2 style={{ color: "#374151", fontWeight: 700 }}>
                {item.name}
              </h2>

              <p style={{ color: "#ea580c", fontWeight: "bold", fontSize: "20px" }}>
                ₹{item.price}
              </p>

              <button
                style={{
                  ...styles.button,
                  background: isAdded ? "#16a34a" : "#f97316"
                }}
                onClick={() => addToCart(item)}
              >
                {isAdded ? "Added ✓" : "Add to Cart"}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
Home.propTypes = {
  cart: PropTypes.array.isRequired,
  addToCart: PropTypes.func.isRequired,
  styles: PropTypes.object.isRequired
};