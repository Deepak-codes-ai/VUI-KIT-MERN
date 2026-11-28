import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "sleepy-music-a9398.firebaseapp.com",
  projectId: "sleepy-music-a9398",
  storageBucket: "sleepy-music-a9398.firebasestorage.app",
  messagingSenderId: "656732177304",
  appId: "1:656732177304:web:71875e5901e3c9d2a321ed",
  measurementId: "G-M83JJL62DR",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };
