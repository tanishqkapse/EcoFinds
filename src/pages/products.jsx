import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "../styles/App.css";

function Products({ currentUser }) {
  const { products, addToCart } = useContext(CartContext);

  return (
    <div className="container">
      <h2>Products</h2>
      <div className="product-list">
        {products.map((item) => (
          <div className="product-card" key={item.id}>
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
            <p>{item.condition}</p>
            <p>{item.description}</p>
            {item.seller === currentUser ? (
              <button disabled>Your Product</button>
            ) : (
              <button onClick={() => addToCart(item, currentUser)}>
                Add to Cart
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;


















