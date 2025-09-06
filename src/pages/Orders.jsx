import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "../styles/App.css";

function Orders({ currentUser }) {
  const { orders } = useContext(CartContext);

  return (
    <div className="container">
      <h2>Your Orders</h2>

      {orders.length === 0 ? (
        <p className="empty-text">You have not placed any orders yet.</p>
      ) : (
        <div className="product-list">
          {orders
            .filter((order) => order.buyer === currentUser)
            .map((order) => (
              <div className="product-card" key={order.id}>
                <img src={order.image} alt={order.name} />
                <h3>{order.name}</h3>
                <p>₹{order.price}</p>
                <p>Status: <strong>Ordered</strong></p>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}

export default Orders;






