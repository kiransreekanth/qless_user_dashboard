// src/services/firebase.js
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// Replace with your actual Firebase config from the QLess project setup
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "qless-project.firebaseapp.com",
  databaseURL: "https://qless-project-default-rtdb.firebaseio.com",
  projectId: "qless-project",
  storageBucket: "qless-project.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);