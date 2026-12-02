import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";

// Ilisi ni sa imong tinuod nga Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyA_w2P3vIpdw4pFR2eqspNBkd62C02f0R8",
  authDomain: "login-63a60.firebaseapp.com",
  projectId: "login-63a60",
  storageBucket: "login-63a60.firebasestorage.app",
  messagingSenderId: "761161221378",
  appId: "1:761161221378:web:24d683f1c9e6962bb7ae1b",
  measurementId: "G-QN29PX0WNW"
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const rememberInput = document.getElementById("rememberMe");
const submitBtn = document.getElementById("submitBtn");
const statusMsg = document.getElementById("statusMsg");
const formTitle = document.getElementById("formTitle");
const formSubtitle = document.getElementById("formSubtitle");
const optionsRow = document.getElementById("optionsRow");
const switchText = document.getElementById("switchText");

let isSignUpMode = false;

function showStatus(message, type) {
  statusMsg.textContent = message;
  statusMsg.className = `status-msg ${type}`;
}

function clearStatus() {
  statusMsg.className = "status-msg";
  statusMsg.textContent = "";
}

document.getElementById("togglePassword").addEventListener("click", () => {
  const isPassword = passwordInput.type === "password";
  passwordInput.type = isPassword ? "text" : "password";
  passwordInput.style.letterSpacing = isPassword ? "0.5px" : "2px";
});

document.addEventListener("click", (e) => {
  if (e.target && e.target.id === "toggleModeLink") {
    e.preventDefault();
    clearStatus();
    isSignUpMode = !isSignUpMode;

    if (isSignUpMode) {
      formTitle.textContent = "Create Account";
      formSubtitle.textContent = "Sign up to get started";
      submitBtn.textContent = "Sign Up";
      optionsRow.style.display = "none";
      switchText.innerHTML =
        'Already have an account? <a href="#" class="signup-link" id="toggleModeLink">Login</a>';
    } else {
      formTitle.textContent = "Welcome Back";
      formSubtitle.textContent = "Sign in to continue";
      submitBtn.textContent = "Login";
      optionsRow.style.display = "flex";
      switchText.innerHTML =
        'Don\'t have an account? <a href="#" class="signup-link" id="toggleModeLink">Create Account</a>';
    }
  }
});

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  clearStatus();
  submitBtn.disabled = true;
  submitBtn.textContent = isSignUpMode ? "Creating Account..." : "Signing In...";

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  try {
    const persistence = rememberInput.checked
      ? browserLocalPersistence
      : browserSessionPersistence;
    await setPersistence(auth, persistence);

    if (isSignUpMode) {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      showStatus(`Account created! Welcome, ${userCredential.user.email}`, "success");
    } else {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      showStatus(`Logged in as ${userCredential.user.email}`, "success");
    }
  } catch (error) {
    const cleanError = error.code
      ? error.code.replace("auth/", "").replaceAll("-", " ")
      : error.message;
    showStatus(`Error: ${cleanError}`, "error");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = isSignUpMode ? "Sign Up" : "Login";
  }
});

document.getElementById("forgotLink").addEventListener("click", async (e) => {
  e.preventDefault();
  clearStatus();
  const email = emailInput.value.trim();

  if (!email) {
    showStatus("Enter your email address first to reset your password.", "error");
    return;
  }

  try {
    await sendPasswordResetEmail(auth, email);
    showStatus("Password reset email sent! Check your inbox.", "success");
  } catch (error) {
    showStatus(`Error: ${error.message}`, "error");
  }
});
