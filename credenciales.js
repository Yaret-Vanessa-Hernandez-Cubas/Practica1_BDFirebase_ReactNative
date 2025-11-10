// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBsi_aaM6ujV7hZ48XLDc4IbMQCOnMZ_h8",
  authDomain: "appfinal-a59a6.firebaseapp.com",
  projectId: "appfinal-a59a6",
  storageBucket: "appfinal-a59a6.firebasestorage.app",
  messagingSenderId: "369079945591",
  appId: "1:369079945591:web:1f3fb8e810e4ea3bcff972"
};

// Initialize Firebase
const appFirebase = initializeApp(firebaseConfig);

export default appFirebase;