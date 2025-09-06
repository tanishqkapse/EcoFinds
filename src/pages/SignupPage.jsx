import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../AuthContext.jsx"; // 1. Import useAuth
import "../styles/App.css";

function Home() {
  const { currentUser } = useAuth(); // 2. Get the current user

  return (
    <div className="container">
      <div className="hero">
        <h1>Welcome to EcoFinds</h1>
        <p>Your sustainable second-hand marketplace.</p>

        {/* 3. This section now changes based on login status */}
        <div className="hero-buttons">
          <Link to="/products" className="btn">Browse Products</Link>
          {currentUser ? (
            <Link to="/seller" className="btn btn-outline">Sell Your Item</Link>
          ) : (
            <Link to="/login" className="btn btn-outline">Login / Sign Up</Link>
          )}
        </div>
      </div>

      <h2>Why Choose EcoFinds?</h2>
      <div className="cards">
        <div className="card">
          <h3>Eco-Friendly</h3>
          <p>Promote sustainability by buying and selling pre-loved items.</p>
        </div>
        <div className="card">
          <h3>Affordable</h3>
          <p>Find quality products at reasonable prices.</p>
        </div>
        <div className="card">
          <h3>Community Driven</h3>
          <p>Support your local community while helping the planet.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;