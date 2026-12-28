
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDZdVCWf1_-EPoy9ymnODBiARvZeLsss-M",
  authDomain: "coffeefuel-7d659.firebaseapp.com",
  projectId: "coffeefuel-7d659",
  storageBucket: "coffeefuel-7d659.firebasestorage.app",
  messagingSenderId: "800727079253",
  appId: "1:800727079253:web:d1ed2190cf107a87a4f7dc"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };
