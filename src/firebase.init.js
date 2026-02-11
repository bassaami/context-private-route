// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries


// DANGER - NEVER UPLOAD TO ONLINE - GITHUB
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCbtf5eJ7Xe_M8UoLRmENIb7GcKWcm4rtw",
  authDomain: "xplore-email-pass-authen.firebaseapp.com",
  projectId: "xplore-email-pass-authen",
  storageBucket: "xplore-email-pass-authen.firebasestorage.app",
  messagingSenderId: "1015794602177",
  appId: "1:1015794602177:web:1f74ce525633f5b87d8440"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app)

// import { auth } from '../firebase.init';