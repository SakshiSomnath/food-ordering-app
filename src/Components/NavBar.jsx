import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function NavBar({ cartCount, styles }) {
  const location = useLocation();

  const navBtn = (path) => ({
    padding: "10px 18px",
    borderRadius: "999px",
    background: location.pathname === path ? "#f97316" : "#fed7aa",
    color: location.pathname === path ? "white" : "#9a3412",
    textDecoration: "none",
    fontWeight: "600"
  });

  return (
    <nav style={styles.nav}>
      <h1 style={{ color: "#ea580c", margin: 0 }}>🍔 Foodie Express</h1>
      <div style={styles.links}>
        <Link to="/" style={navBtn("/")}>Home</Link>
        <Link to="/cart" style={navBtn("/cart")}>Cart ({cartCount})</Link>
        <Link to="/checkout" style={navBtn("/checkout")}>Checkout</Link>
      </div>
    </nav>
  );
}