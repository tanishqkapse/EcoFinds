// src/productService.js
import { db } from "./firebase";
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc } from "firebase/firestore";

// Reference to "Products" collection (with a capital 'P')
const productsCollection = collection(db, "Products");

// ✅ Add a product
export const addProduct = async (product) => {
  try {
    const docRef = await addDoc(productsCollection, product);
    console.log("Product added with ID:", docRef.id);
  } catch (error) {
    console.error("Error adding product:", error);
  }
};

// ✅ Get all products
export const getProducts = async () => {
  const querySnapshot = await getDocs(productsCollection);
  return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};

// ✅ Update a product
export const updateProduct = async (id, updatedData) => {
  try {
    const productRef = doc(db, "Products", id);
    await updateDoc(productRef, updatedData);
    console.log("Product updated:", id);
  } catch (error) {
    console.error("Error updating product:", error);
  }
};

// ✅ Delete a product
export const deleteProduct = async (id) => {
  try {
    const productRef = doc(db, "Products", id);
    await deleteDoc(productRef);
    console.log("Product deleted:", id);
  } catch (error) {
    console.error("Error deleting product:", error);
  }
};