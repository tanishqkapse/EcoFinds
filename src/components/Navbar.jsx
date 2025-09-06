import React from "react";
import { NavLink } from "react-router-dom";
import "../styles/App.css";

function Navbar() {
  return (
    <nav className="navbar">
      <ul>
        <li>
          <NavLink to="/" className={({ isActive }) => (isActive ? "active-link" : "")}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/products" className={({ isActive }) => (isActive ? "active-link" : "")}>
            Products
          </NavLink>
        </li>
        <li>
          <NavLink to="/cart" className={({ isActive }) => (isActive ? "active-link" : "")}>
            Cart
          </NavLink>
        </li>
        <li>
          <NavLink to="/seller" className={({ isActive }) => (isActive ? "active-link" : "")}>
            Sell Product
          </NavLink>
        </li>
        <li>
          <NavLink to="/orders" className={({ isActive }) => (isActive ? "active-link" : "")}>
            Orders
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;



//cd C:\EcoFinds\ecofinds
//npm run dev

