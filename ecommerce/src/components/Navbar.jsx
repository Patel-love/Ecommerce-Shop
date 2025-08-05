// import React from "react";
// import { Link } from "react-router-dom";
// import { useSelector } from "react-redux";

// const Navbar = () => {
//   const cart = useSelector((state) => state.cart);

//   return (
//     <nav style={styles.navbar}>
//       {/* Logo */}
//       <h2 style={styles.logo}>🛍️ EcommerceShop</h2>

//       {/* Links */}
//       <div style={styles.links}>
//         <Link to="/" style={styles.link}>Home</Link>
//         <Link to="/add-product" style={styles.link}>Add Product</Link>
//         <Link to="/cart" style={styles.link}>Cart ({cart.length})</Link>
//         <Link to="/login" style={styles.link}>Login</Link>
//       </div>
//     </nav>
//   );
// };

// const styles = {
//   navbar: {
//     background: "linear-gradient(to right, #1e3c72, #2a5298)", // 💙 Deep Blue Gradient
//     padding: "14px 30px",
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     position: "sticky",
//     top: 0,
//     zIndex: 999,
//     boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
//   },
//   logo: {
//     color: "#ffffff",
//     fontSize: "26px",
//     fontWeight: "bold",
//     margin: 0,
//     fontFamily: "Segoe UI, sans-serif",
//     textShadow: "1px 1px 3px rgba(0,0,0,0.3)",
//   },
//   links: {
//     display: "flex",
//     gap: "25px",
//   },
//   link: {
//     color: "#ffffff",
//     textDecoration: "none",
//     fontSize: "16px",
//     padding: "6px 12px",
//     borderRadius: "6px",
//     transition: "background 0.3s",
//   },
// };

// export default Navbar;



// import React from "react";
// import { Link } from "react-router-dom";
// import { useSelector, useDispatch } from "react-redux";
// import { clearUser } from "../redux/userSlice";

// const Navbar = () => {
//   const cart = useSelector((state) => state.cart);
//   const user = useSelector((state) => state.user);
//   const dispatch = useDispatch();

//   const handleLogout = () => {
//     dispatch(clearUser());
//     alert("\u{1F44B} Logged out successfully!");
//   };

//   return (
//     <nav style={styles.navbar}>
//       <h2 style={styles.logo}>\u{F6CD}\uFE0F EcommerceShop</h2>
//       <div style={styles.links}>
//         <Link to="/" style={styles.link}>Home</Link>
//         <Link to="/add-product" style={styles.link}>Add Product</Link>
//         <Link to="/cart" style={styles.link}>Cart ({cart.length})</Link>

//         {user ? (
//           <>
//             <span style={{ color: "#fff", fontWeight: "bold" }}>\u{F44B} {user.email}</span>
//             <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
//           </>
//         ) : (
//           <Link to="/login" style={styles.link}>Login</Link>
//         )}
//       </div>
//     </nav>
//   );
// };

// const styles = {
//   navbar: {
//     background: "linear-gradient(to right, #1e3c72, #2a5298)",
//     padding: "14px 30px",
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     position: "sticky",
//     top: 0,
//     zIndex: 999,
//     boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
//   },
//   logo: {
//     color: "#ffffff",
//     fontSize: "26px",
//     fontWeight: "bold",
//     margin: 0,
//     fontFamily: "Segoe UI, sans-serif",
//     textShadow: "1px 1px 3px rgba(0,0,0,0.3)",
//   },
//   links: {
//     display: "flex",
//     gap: "25px",
//     alignItems: "center",
//   },
//   link: {
//     color: "#ffffff",
//     textDecoration: "none",
//     fontSize: "16px",
//     padding: "6px 12px",
//     borderRadius: "6px",
//     transition: "background 0.3s",
//   },
//   logoutBtn: {
//     backgroundColor: "#f44336",
//     color: "#fff",
//     border: "none",
//     borderRadius: "6px",
//     padding: "6px 12px",
//     cursor: "pointer",
//   }
// };

// export default Navbar;
import React from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { clearUser } from "../redux/userSlice";

const Navbar = () => {
  const cart = useSelector((state) => state.cart);
  const user = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(clearUser());
    alert("👋 Logged out successfully!");
  };

  return (
    <nav style={styles.navbar}>
      <h2 style={styles.logo}>🛍️ EcommerceShop</h2>
      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/add-product" style={styles.link}>Add Product</Link>
        <Link to="/cart" style={styles.link}>Cart ({cart.reduce((total, item) => total + item.qty, 0)})</Link>

        {user ? (
          <>
            <span style={{ color: "#fff", fontWeight: "bold" }}>👋 {user.email}</span>
            <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/signup" style={styles.link}>Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    background: "linear-gradient(to right, #1e3c72, #2a5298)",
    padding: "14px 30px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    position: "sticky",
    top: 0,
    zIndex: 999,
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
  },
  logo: {
    color: "#ffffff",
    fontSize: "26px",
    fontWeight: "bold",
    margin: 0,
    fontFamily: "Segoe UI, sans-serif",
    textShadow: "1px 1px 3px rgba(0,0,0,0.3)",
  },
  links: {
    display: "flex",
    gap: "25px",
    alignItems: "center",
  },
  link: {
    color: "#ffffff",
    textDecoration: "none",
    fontSize: "16px",
    padding: "6px 12px",
    borderRadius: "6px",
    transition: "background 0.3s",
  },
  logoutBtn: {
    backgroundColor: "#f44336",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    padding: "6px 12px",
    cursor: "pointer",
  }
};

export default Navbar;