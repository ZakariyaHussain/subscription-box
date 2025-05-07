// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC2W76I8vez_Fwkelrk3vChMHRK1bKFtMs",
  authDomain: "subscription-box-3e1c9.firebaseapp.com",
  projectId: "subscription-box-3e1c9",
  storageBucket: "subscription-box-3e1c9.firebasestorage.app",
  messagingSenderId: "873075410043",
  appId: "1:873075410043:web:47d8e51efad4615fb48ede"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);