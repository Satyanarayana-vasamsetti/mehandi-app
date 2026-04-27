import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Replace with your actual Firebase config object
// You can find this in your Firebase Console -> Project Settings -> General -> Your apps
const firebaseConfig = {
  apiKey: "AIzaSyDXUk6PSR4ncKkN1kjuia2VIfEkEmTIPb8",
  authDomain: "satya-mehandi.firebaseapp.com",
  projectId: "satya-mehandi",
  storageBucket: "satya-mehandi.firebasestorage.app",
  messagingSenderId: "976714078626",
  appId: "1:976714078626:web:1198596bcbcb087adcbafb",
  measurementId: "G-4PPDB6FD05"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
