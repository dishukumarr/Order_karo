// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
 

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "order-karo-f1ded.firebaseapp.com",
  projectId: "order-karo-f1ded",
  storageBucket: "order-karo-f1ded.firebasestorage.app",
  messagingSenderId: "475899747828",
  appId: "1:475899747828:web:06ade30c820a27872beda1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);
const storage = getStorage(app);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();


