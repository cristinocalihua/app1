// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBmX4e1EBRdvw2ysChZkPHnwhYJDNq5Ygc",
  authDomain: "datosreact.firebaseapp.com",
  projectId: "datosreact",
  storageBucket: "datosreact.firebasestorage.app",
  messagingSenderId: "14284581372",
  appId: "1:14284581372:web:298781c08f283b21e0ea79",
  measurementId: "G-PRBDGYWTM1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app)
