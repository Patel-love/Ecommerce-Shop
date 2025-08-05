// import React, { useState } from "react";
// import { createUserWithEmailAndPassword } from "firebase/auth";
// import { auth } from "../firebase";
// import { useNavigate } from "react-router-dom";

// const SignUp = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleSignup = async (e) => {
//     e.preventDefault();
//     try {
//       await createUserWithEmailAndPassword(auth, email, password);
//       alert("✅ Signup successful! Please login.");
//       setEmail("");
//       setPassword("");
//       navigate("/login");
//     } catch (error) {
//       switch (error.code) {
//         case "auth/email-already-in-use":
//           alert("⚠️ This email is already registered. Try logging in.");
//           break;
//         case "auth/invalid-email":
//           alert("⚠️ Invalid email format.");
//           break;
//         case "auth/weak-password":
//           alert("⚠️ Password should be at least 6 characters.");
//           break;
//         default:
//           alert("❌ Something went wrong. Please try again.");
//       }
//     }
//   };

//   return (
//     <div style={styles.container}>
//       <div style={styles.box}>
//         <h2 style={styles.title}>📝 Sign Up</h2>
//         <form onSubmit={handleSignup}>
//           <input
//             type="email"
//             placeholder="Enter email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//             style={styles.input}
//           />
//           <input
//             type="password"
//             placeholder="Enter password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//             style={styles.input}
//           />
//           <button type="submit" style={styles.button}>Sign Up</button>
//         </form>
//       </div>
//     </div>
//   );
// };

// const styles = {
//   container: {
//     minHeight: "100vh",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     background: "linear-gradient(to right, #ffe0b2, #ffcc80)",
//   },
//   box: {
//     background: "#fff",
//     padding: "40px",
//     borderRadius: "12px",
//     boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
//     width: "300px",
//     textAlign: "center",
//   },
//   title: {
//     marginBottom: "20px",
//     fontSize: "24px",
//     color: "#ef6c00",
//   },
//   input: {
//     width: "100%",
//     padding: "10px",
//     marginBottom: "15px",
//     border: "1px solid #ccc",
//     borderRadius: "6px",
//     fontSize: "14px",
//   },
//   button: {
//     width: "100%",
//     padding: "10px",
//     backgroundColor: "#ef6c00",
//     color: "#fff",
//     border: "none",
//     borderRadius: "6px",
//     fontSize: "16px",
//     cursor: "pointer",
//   },
// };

// export default SignUp;


import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate, Link } from "react-router-dom";

const SignUp = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("✅ Signup successful! Please login.");
      setEmail("");
      setPassword("");
      navigate("/login");
    } catch (error) {
      switch (error.code) {
        case "auth/email-already-in-use":
          alert("⚠️ This email is already registered. Try logging in.");
          break;
        case "auth/invalid-email":
          alert("⚠️ Invalid email format.");
          break;
        case "auth/weak-password":
          alert("⚠️ Password should be at least 6 characters.");
          break;
        default:
          alert("❌ Something went wrong. Please try again.");
      }
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h2 style={styles.title}>📝 Sign Up</h2>
        <form onSubmit={handleSignup}>
          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={styles.input}
          />
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={styles.input}
          />
          <button type="submit" style={styles.button}>Sign Up</button>
        </form>
        <p style={styles.linkText}>
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(to right, #ffe0b2, #ffcc80)",
  },
  box: {
    background: "#fff",
    padding: "40px",
    borderRadius: "12px",
    boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
    width: "300px",
    textAlign: "center",
  },
  title: {
    marginBottom: "20px",
    fontSize: "24px",
    color: "#ef6c00",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    fontSize: "14px",
  },
  button: {
    width: "100%",
    padding: "10px",
    backgroundColor: "#ef6c00",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontSize: "16px",
    cursor: "pointer",
  },
  linkText: {
    marginTop: "15px",
    fontSize: "14px",
  },
};

export default SignUp;
