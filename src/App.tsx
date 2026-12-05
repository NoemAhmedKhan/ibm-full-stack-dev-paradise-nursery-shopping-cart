// src/App.tsx
import React, { useState } from "react";
import AboutUs from "./AboutUs";
import ProductList from "./ProductList";
import CartItem from "./CartItem";
import "./App.css";

function App() {
  const [page, setPage] = useState<"home" | "plants" | "cart">("home");

  if (page === "plants") {
    return <ProductList onNavigate={setPage} />;
  }

  if (page === "cart") {
    return <CartItem onNavigate={setPage} />;
  }

  return (
    <div className="landing-page">
      <div className="landing-content">
        <h1>Welcome to Paradise Nursery</h1>
        <AboutUs />
        <button className="get-started-btn" onClick={() => setPage("plants")}>
          Get Started
        </button>
      </div>
    </div>
  );
}

export default App;
