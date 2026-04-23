import { auth, db } from "./firebase.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

import {
  setDoc,
  doc
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// Validation
function validate(email, password, name = "") {
  if (!email.includes("@")) return "Invalid email";
  if (password.length < 6) return "Password must be 6+ chars";
  if (name !== "" && name.length < 3) return "Name too short";
  return null;
}

// Signup
window.signup = async () => {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const msg = document.getElementById("msg");

  const error = validate(email, password, name);
  if (error) return (msg.innerText = error);

  try {
    const userCred = await createUserWithEmailAndPassword(auth, email, password);

    await setDoc(doc(db, "users", userCred.user.uid), {
      name,
      email
    });

    msg.innerText = "Signup successful!";
    window.location.href = "index.html";

  } catch (err) {
    msg.innerText = err.message;
  }
};

// Login
window.login = async () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const msg = document.getElementById("msg");

  const error = validate(email, password);
  if (error) return (msg.innerText = error);

  try {
    await signInWithEmailAndPassword(auth, email, password);
    window.location.href = "dashboard.html";
  } catch (err) {
    msg.innerText = "Invalid email or password";
  }
};