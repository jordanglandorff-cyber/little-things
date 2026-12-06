// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
export const firebaseConfig = {
  apiKey: "AIzaSyBNbvRJBfEaJ9aAfwUEIF3P1q3fpGA_-uQ",
  authDomain: "little-things-72cdb.firebaseapp.com",
  projectId: "little-things-72cdb",
  storageBucket: "little-things-72cdb.firebasestorage.app",
  messagingSenderId: "713151362363",
  appId: "1:713151362363:web:1b9c62c340fbadf82c731e",
  measurementId: "G-2Y0BRF1GRN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);