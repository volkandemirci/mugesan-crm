// Firebase Configuration
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB5EHpINbgaIMHf3PZ2-8V7EwW2go8OQjk",
  authDomain: "mugesan-2ea98.firebaseapp.com",
  projectId: "mugesan-2ea98",
  storageBucket: "mugesan-2ea98.firebasestorage.app",
  messagingSenderId: "240080875172",
  appId: "1:240080875172:web:1f84296a40320a49810031"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
