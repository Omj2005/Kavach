// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDMVV33kgJdO-Plxqwp7pea3iCdPz3b1Yk",
  authDomain: "kavach-5998e.firebaseapp.com",
  projectId: "kavach-5998e",
  storageBucket: "kavach-5998e.firebasestorage.app",
  messagingSenderId: "726042193941",
  appId: "1:726042193941:web:c364a7ca5c88f7b4339e1c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
