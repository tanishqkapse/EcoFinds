// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./AuthContext.jsx";

import Navbar from "./components/Navbar.jsx";
import Home from "./pages/home.jsx";
import Products from "./pages/products.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import SignupPage from "./pages/SignupPage.jsx"; // <-- 1. IMPORT IT

import "./styles/App.css";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} /> {/* <-- 2. ADD THE ROUTE */}
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;