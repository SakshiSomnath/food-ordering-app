import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Home from "./components/Home";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";

export default function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => setCart([...cart, item]);

  const removeFromCart = (index) =>
    setCart(cart.filter((_, i) => i !== index));

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const styles = {
    page: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #fff7ed, #fee2e2)",
      fontFamily: "Arial, sans-serif"
    },

    nav: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "20px 40px",
      background: "white",
      boxShadow: "0 2px 10px rgba(0,0,0,0.08)"
    },

    links: {
      display: "flex",
      gap: "18px",
      fontSize: "18px"
    },

    hero: {
      textAlign: "center",
      padding: "30px 20px"
    },

    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
      gap: "24px",
      padding: "20px 40px 50px",
      maxWidth: "1200px",
      margin: "0 auto"
    },

    card: {
      background: "white",
      borderRadius: "20px",
      overflow: "hidden",
      boxShadow: "0 4px 16px rgba(0,0,0,0.12)"
    },

    img: {
      width: "100%",
      height: "180px",
      objectFit: "cover"
    },

    cardBody: {
      padding: "16px",
      textAlign: "center"
    },

    button: {
      marginTop: "12px",
      color: "white",
      border: "none",
      padding: "10px 18px",
      borderRadius: "999px",
      cursor: "pointer"
    },

    panel: {
      maxWidth: "700px",
      margin: "40px auto",
      background: "white",
      borderRadius: "20px",
      padding: "30px",
      boxShadow: "0 4px 16px rgba(0,0,0,0.12)"
    }
  };

  return (
    <BrowserRouter>
      <div style={styles.page}>
        <NavBar cartCount={cart.length} styles={styles} />

        <div style={styles.hero}>
          <h2
            style={{
              fontSize: "42px",
              color: "#ea580c",
              marginBottom: "10px"
            }}
          >
            Delicious Food Delivered Fast 🚀
          </h2>
          <p>Choose your favorite meals and order instantly</p>
        </div>

        <Routes>
          <Route
            path="/"
            element={
              <Home
                cart={cart}
                addToCart={addToCart}
                styles={styles}
              />
            }
          />

          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                removeFromCart={removeFromCart}
                total={total}
                styles={styles}
              />
            }
          />

          <Route
            path="/checkout"
            element={<Checkout total={total} styles={styles} />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}