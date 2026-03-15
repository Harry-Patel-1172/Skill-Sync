// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import {getFirestore} from "firebase/firestore";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBvb9_wY6qMKi7NIl9NZcK498pgoo_14Q8",
  authDomain: "skill-sync-6e32f.firebaseapp.com",
  projectId: "skill-sync-6e32f",
  storageBucket: "skill-sync-6e32f.appspot.com",
  messagingSenderId: "437526047905",
  appId: "1:437526047905:web:2a1d90d26c6de7f26594e0"
};

// Initialize Firebase
 const app = initializeApp(firebaseConfig);
 const auth = getAuth(app);
 const firestore = getFirestore(app);
 const storage = getStorage(app);
 export { auth, app, firestore, storage };