// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import {getAuth} from "firebase/auth";  
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAYTqWLF-m0HYKu3vMLaiEhNkG0HXuI4Vw",
  authDomain: "fir-dcc97.firebaseapp.com",
  databaseURL: "https://fir-dcc97-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "fir-dcc97",
  storageBucket: "fir-dcc97.firebasestorage.app",
  messagingSenderId: "748088700591",
  appId: "1:748088700591:web:2eddb57710da515222ee5a",
  measurementId: "G-CRE0X9XKQ2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);
export const auth = getAuth(app);