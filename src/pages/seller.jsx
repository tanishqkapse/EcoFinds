import React, { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import "../styles/App.css";

function Seller({ currentUser }) {
  const { addProduct } = useContext(CartContext);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [condition, setCondition] = useState("Good");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !price || !imageFile || !category || !description) return;

    const imagePath = URL.createObjectURL(imageFile);

    const newProduct = {
      id: Date.now(),
      name,
      price: parseInt(price),
      condition,
      category,
      description,
      image: imagePath,
      seller: currentUser,
    };

    addProduct(newProduct);

    // Reset fields
    setName("");
    setPrice("");
    setCondition("Good");
    setCategory("");
    setDescription("");
    setImageFile(null);

    alert("Product uploaded successfully!");
  };

  return (
    <div className="container">
      <h2>Upload Your Product</h2>
      <form className="upload-card" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Price in ₹"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <select value={condition} onChange={(e) => setCondition(e.target.value)}>
          <option>Excellent</option>
          <option>Good</option>
          <option>Fair</option>
        </select>
        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImageFile(e.target.files[0])}
        />
        <button type="submit">Upload Product</button>
      </form>
    </div>
  );
}

export default Seller;








