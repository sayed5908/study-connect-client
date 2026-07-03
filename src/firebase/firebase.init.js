// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC8yEFB794OKMV8grncE6SkmDnyG1rUghI",
  authDomain: "study-connect-e0a65.firebaseapp.com",
  projectId: "study-connect-e0a65",
  storageBucket: "study-connect-e0a65.firebasestorage.app",
  messagingSenderId: "831475369906",
  appId: "1:831475369906:web:b3fe9641e1a98cf45106ab"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);