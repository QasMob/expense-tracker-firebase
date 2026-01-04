// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from 'firebase/auth'
import {getFirestore} from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyD_YvQFf3XGVZKtbK_1IrshFUf26F-QL9s",
  authDomain: "expense-tracker-c09f5.firebaseapp.com",
  projectId: "expense-tracker-c09f5",
  storageBucket: "expense-tracker-c09f5.firebasestorage.app",
  messagingSenderId: "184744228172",
  appId: "1:184744228172:web:210591ddb8c50741cc8be9",
  measurementId: "G-XXTHNRVKB3"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)
export const googleProvider = new GoogleAuthProvider()
export const db = getFirestore(app)

