import { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  // Default products
  const defaultProducts = [
    {
      id: 1,
      name: "Chair",
      price: 1200,
      condition: "Good",
      category: "Furniture",
      description: "Second-hand wooden chair",
      image: "/images/chair.jpg",
      seller: "admin",
    },
    {
      id: 2,
      name: "Books",
      price: 500,
      condition: "Excellent",
      category: "Books",
      description: "Assorted second-hand books",
      image: "/images/books.jpg",
      seller: "admin",
    },
    {
      id: 3,
      name: "Bag",
      price: 800,
      condition: "Fair",
      category: "Accessories",
      description: "Used eco-friendly bag",
      image: "/images/bag.jpg",
      seller: "admin",
    },
  ];

  const [products, setProducts] = useState(defaultProducts);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);

  const addProduct = (product) => {
    setProducts((prev) => [...prev, product]);
  };

  const addToCart = (product, currentUser) => {
    if (product.seller === currentUser) return; // Cannot add your own product
    setCart((prev) => [...prev, product]);
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const placeOrder = (currentUser) => {
    const newOrders = cart.map((item) => ({ ...item, buyer: currentUser }));
    setOrders((prev) => [...prev, ...newOrders]);
    setCart([]);
  };

  return (
    <CartContext.Provider
      value={{
        products,
        addProduct,
        cart,
        addToCart,
        removeFromCart,
        orders,
        placeOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};














