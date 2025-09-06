import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "../styles/App.css";

function Cart({ currentUser }) {
  const { cart, removeFromCart, placeOrder } = useContext(CartContext);

  return (
    <div className="container">
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <p className="empty-text">Your cart is empty.</p>
      ) : (
        <div>
          <div className="product-list">
            {cart.map((item) => (
              <div className="product-card" key={item.id}>
                <img src={item.image} alt={item.name} />
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>
                <p>{item.condition}</p>
                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-footer">
            <button
              className="order-btn"
              onClick={() => placeOrder(currentUser)}
            >
              Order Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
















