import React, { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";
import ProductCard from "../components/ProductCard";

const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchAPI = async () => {
      const res = await fetch("https://api.escuelajs.co/api/v1/products");
      const data = await res.json();
      const formatted = data.map((item) => ({
        id: item.id,
        name: item.title,
        price: item.price,
        description: item.description,
        image: item.images[0],
      }));

      setProducts((prev) => [...prev, ...formatted]);
    };

    const unsub = onSnapshot(collection(db, "products"), (snapshot) => {
      const fireProducts = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setProducts([...fireProducts]);
      fetchAPI();
    });

    return () => unsub();
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>🛍️ Trending Products</h2>

      {products.length === 0 ? (
        <p style={styles.loading}>Loading products...</p>
      ) : (
        <div style={styles.list}>
          {products.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    background: "linear-gradient(to right, #f8f9fa, #e3e6eb)",
    minHeight: "100vh",
    padding: "40px 20px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  heading: {
    textAlign: "center",
    fontSize: "36px",
    fontWeight: "bold",
    marginBottom: "40px",
    color: "#2d2d2d",
    textShadow: "1px 1px 2px rgba(0,0,0,0.1)",
  },
  loading: {
    textAlign: "center",
    fontSize: "20px",
    color: "#666",
  },
  list: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "35px",
    padding: "0 15px",
  },
};

export default Home;
