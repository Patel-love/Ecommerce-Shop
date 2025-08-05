import React, { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";

const AddProduct = () => {
  const [product, setProduct] = useState({
    name: "",
    price: "",
    description: "",
    image: "", 
  });

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const handleAdd = async (e) => {
    e.preventDefault(); // 

    // koy filed empty ho to alert 
    if (!product.name || !product.price || !product.image) {
      alert("❗Please fill all required fields!");
      return;
    }

    try {
      await addDoc(collection(db, "products"), { // use :- firebase me naya data add karne ke liye 
        ...product,
        price: parseFloat(product.price),
      });

      alert("✅ Product added successfully!");

      // Add hojaye bad me sari field Empty
      setProduct({
        name: "",
        price: "",
        description: "",
        image: "",
      });
    } catch (error) {
      console.error("Error adding product:", error);
      alert("❌ Something went wrong while adding product");
    }
  };

  return (
    <div style={styles.container}>
      <h2>➕ Add New Product</h2>
      <form onSubmit={handleAdd} style={styles.form}>
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={product.name}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={product.price}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={product.image}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <textarea
          name="description"
          placeholder="Description"
          value={product.description}
          onChange={handleChange}
          rows={4}
          style={styles.textarea}
        />

        <button type="submit" style={styles.button}>Add Product</button>
      </form>
    </div>
  );
};

const styles = {
  container: {
    padding: "30px",
    maxWidth: "500px",
    margin: "100px auto",
    border: "1px solid #ddd",
    borderRadius: "10px",
    // boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    // boxshadow: "rgba(0, 0, 0, 0.90) 0px 22px 70px 4px"
   boxShadow:
    "rgba(0, 0, 0, 0.25) 0px 54px 55px, " +
    "rgba(0, 0, 0, 0.12) 0px -12px 30px, " +
    "rgba(0, 0, 0, 0.12) 0px 4px 6px, " +
    "rgba(0, 0, 0, 0.17) 0px 12px 13px, " +
    "rgba(0, 0, 0, 0.09) 0px -3px 5px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  input: {
    padding: "10px",
    fontSize: "16px",
  },
  textarea: {
    padding: "10px",
    fontSize: "16px",
  },
  button: {
    padding: "10px",
    fontSize: "16px",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default AddProduct;
