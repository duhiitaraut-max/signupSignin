// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
 apiKey: "AIzaSyCekLeDaK0VVgs0rG1KL6EFSCPN3vKRWDU",
  authDomain: "authentication-a2817.firebaseapp.com",
  projectId: "authentication-a2817",
  storageBucket: "authentication-a2817.firebasestorage.app",
  messagingSenderId: "909234883679",
  appId: "1:909234883679:web:34ac9333d350f7ede65fea",
  measurementId: "G-CTVXQFQM3B"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);