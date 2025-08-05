// import React from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { addToCart } from "../redux/cartSlice";
// import { useNavigate } from "react-router-dom";

// const ProductCard = ({ product }) => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const user = useSelector((state) => state.user);

//   const handleAdd = () => {
//     if (!user) {
//       //  Agar user login nahi hai to alert aur redirect
//       alert("⚠️ Please login first to add to cart!");
//       navigate("/login");
//       return;
//     }
//      // User login hai to product cart me add hojayega
//     dispatch(addToCart(product));
//     alert("✅ Product added to cart!");
//   };

//   return (
//     <div style={styles.card}>
//       <img src={product.image} alt={product.name} style={styles.image} />
//       <h3 style={styles.title}>{product.name}</h3>
//       <p style={styles.price}>₹{product.price}</p>
//       <p style={styles.desc}>
//         {product.description?.slice(0, 100)}...
//       </p>
//       <button style={styles.button} onClick={handleAdd}>🛒 Add to Cart</button>
//     </div>
//   );
// };

// const styles = {
//   card: {
//     backgroundColor: "#ffffff",
//     borderRadius: "16px",
//    boxshadow: "rgba(17, 17, 26, 0.1) 0px 8px 24px, rgba(17, 17, 26, 0.1) 0px 16px 56px, rgba(17, 17, 26, 0.1) 0px 24px 80px",
//     padding: "20px",
//     width: "100%",
//     textAlign: "center",
//     transition: "transform 0.3s",
//     cursor: "pointer",
//   },
//   image: {
//     width: "100%",
//     height: "180px",
//     objectFit: "cover",
//     borderRadius: "10px",
//     marginBottom: "12px",
//   },
//   title: {
//     fontSize: "18px",
//     fontWeight: "600",
//     color: "#333",
//     marginBottom: "5px",
//   },
//   price: {
//     fontSize: "16px",
//     fontWeight: "bold",
//     color: "#2196f3",
//     marginBottom: "8px",
//   },
//   desc: {
//     fontSize: "14px",
//     color: "#777",
//     marginBottom: "15px",
//     height: "40px",
//     overflow: "hidden",
//   },
//   button: {
//     padding: "10px 10px",
//     background: "linear-gradient(to right, #4a90e2, #007aff)",
//     color: "#fff",
//     border: "none",
//     borderRadius: "8px",
//     fontWeight: "bold",
//     fontSize: "15px",
//     cursor: "pointer",
//     transition: "0.3s",
//   },
// };

// export default ProductCard;


import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { useNavigate } from "react-router-dom";
import { doc, deleteDoc } from "firebase/firestore";
import { db } from "../firebase";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.user);

  const handleAdd = () => {
    if (!user) {
      alert("⚠️ Please login first!");
      setTimeout(() => {
        navigate("/login");
      }, 100);
      return;
    }
    dispatch(addToCart(product));
    alert("✅ Product added to cart!");
  };

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await deleteDoc(doc(db, "products", product.id));
        alert("🗑️ Product deleted successfully!");
      } catch (err) {
        alert("❌ Failed to delete product");
      }
    }
  };

  return (
    <div style={styles.card}>
      <img src={product.image} alt={product.name} style={styles.image} />
      <div style={styles.content}>
        <h3 style={styles.title}>{product.name}</h3>
        <p style={styles.price}>₹{product.price}</p>
        <p style={styles.desc}>{product.description?.slice(0, 100)}...</p>
        <div style={styles.buttonGroup}>
          <button style={styles.addBtn} onClick={handleAdd}>🛒 Add to Cart</button>
          {user?.email === "admin@gmail.com" && (
            <button
              onClick={handleDelete}
              style={styles.deleteBtn}
            >
              🗑️ Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: "#fff",
    borderRadius: "20px",
    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.1)",
    overflow: "hidden",
    transition: "transform 0.3s ease",
    width: "100%",
    maxWidth: "320px",
    margin: "auto",
    display: "flex",
    flexDirection: "column",
  },
  image: {
    width: "100%",
    height: "220px",
    objectFit: "cover",
  },
  content: {
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  title: {
    fontSize: "20px",
    fontWeight: "600",
    color: "#2c3e50",
  },
  price: {
    fontSize: "18px",
    color: "#27ae60",
    fontWeight: "bold",
  },
  desc: {
    fontSize: "14px",
    color: "#7f8c8d",
    lineHeight: "1.4",
    minHeight: "40px",
  },
  buttonGroup: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "10px",
  },
  addBtn: {
    flex: 1,
    marginRight: "10px",
    padding: "10px",
    background: "linear-gradient(to right, #00c6ff, #0072ff)",
    border: "none",
    borderRadius: "8px",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "14px",
    transition: "0.3s",
  },
  deleteBtn: {
    flex: 1,
    padding: "10px",
    backgroundColor: "#e74c3c",
    border: "none",
    borderRadius: "8px",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "14px",
    transition: "0.3s",
  },
};

export default ProductCard;
