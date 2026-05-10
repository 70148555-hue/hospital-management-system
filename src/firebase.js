import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC7yBxXwNUvbF9heYJ1zjTsjX1s7kWfUcs",
  authDomain: "hospital-app-530b3.firebaseapp.com",
  projectId: "hospital-app-530b3",
  storageBucket: "hospital-app-530b3.appspot.com",
  messagingSenderId: "640630299303",
  appId: "1:640630299303:web:5137497fd5c6e9aca89982"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);