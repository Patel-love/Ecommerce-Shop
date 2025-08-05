import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAn4_Xz-Ev7-nKUKKcQfTs_wWqKq5CquII",
  authDomain: "ecommerce-1a087.firebaseapp.com",
  projectId: "ecommerce-1a087",
  storageBucket: "ecommerce-1a087.appspot.com",
  messagingSenderId: "145577899",
  appId: "1:145577899:web:8cb353b834bcc2f81024ee",
  measurementId: "G-3HL0LZX7PL"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
