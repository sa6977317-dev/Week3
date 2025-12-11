import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../index.css"; // Import global CSS and flip animation styles
import Front from "./Front";
import Back from "./Back";

export default function AuthPage() {
  const location = useLocation();

  // Initialize flip state from navigation (e.g., from another page)
  const initialFlip = location.state?.flip || false;
  const [flip, setFlip] = useState(initialFlip);

  // State for handling error messages for login and signup forms
  const [loginErr, setLoginErr] = useState(null);
  const [signupErr, setSignupErr] = useState(null);

  const navigate = useNavigate();

  // ------------------- LOGIN FUNCTION -------------------
  const handleLoginSubmit = async (e) => {
    e.preventDefault();

    // Extract form data as key-value object
    let data = new FormData(e.target);
    let formEntry = Object.fromEntries(data.entries());
    const { email, password } = formEntry;

    // Simple front-end validation
    if (!email || !password) {
      setLoginErr("Email and password are required");
      return setTimeout(() => setLoginErr(null), 2000);
    }
    if (password.length < 6) {
      setLoginErr("Password must be at least 6 characters");
      return setTimeout(() => setLoginErr(null), 2000);
    }

    // Send login request to backend
    try {
      let result = await fetch(`${import.meta.env.VITE_BACKEND_URL}login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      let response = await result.json();

      // Handle backend response
      if (response.message === "Login successful") {
        localStorage.setItem("token", response.token); // Save token
        navigate("/home"); // Redirect to home page
      } else {
        setLoginErr(response.message);
        setTimeout(() => setLoginErr(null), 2000);
      }
    } catch (err) {
      console.log("Login error:", err);
    }
  };

  // ------------------- SIGNUP FUNCTION -------------------
  const handleSignupSubmit = async (e) => {
    e.preventDefault();

    // Extract form data
    let data = new FormData(e.target);
    let formEntry = Object.fromEntries(data.entries());
    const { username, email, password, confirmPassword } = formEntry;

    // Front-end validations
    if (!username || !email || !password || !confirmPassword) {
      setSignupErr("All fields are required");
      return setTimeout(() => setSignupErr(null), 2000);
    }
    if (username.trim().length < 3) {
      setSignupErr("Username must be at least 3 characters");
      return setTimeout(() => setSignupErr(null), 2000);
    }
    if (password.length < 6) {
      setSignupErr("Password must be at least 6 characters");
      return setTimeout(() => setSignupErr(null), 2000);
    }
    if (password !== confirmPassword) {
      setSignupErr("Passwords do not match");
      return setTimeout(() => setSignupErr(null), 2000);
    }

    // Send signup request to backend
    try {
      let result = await fetch(`${import.meta.env.VITE_BACKEND_URL}signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: username, email, password }),
      });

      let response = await result.json();

      // Handle backend response
      if (response.message === "Signup successful!") {
        localStorage.setItem("token", response.token); // Save token
        navigate("/home"); // Redirect to home page
      } else {
        setSignupErr(response.message);
        setTimeout(() => setSignupErr(null), 2000);
      }
    } catch (err) {
      console.log("Signup error:", err);
    }
  };

  return (
    <div>
      {/* HEADER */}
      <header className="main-header">
        <h1>Built by Saif Ali</h1>
      </header>

      {/* AUTH CARD WRAPPER */}
      <div className="auth-wrapper">
        <div className={`auth-card ${flip ? "flip" : ""}`}>
          <Front
            handleLoginSubmit={handleLoginSubmit}
            setFlip={setFlip}
            loginErr={loginErr}
          />

          <Back
            setFlip={setFlip}
            handleSignupSubmit={handleSignupSubmit}
            signupErr={signupErr}
          />
        </div>
      </div>

      {/* FOOTER */}
      <footer className="main-footer">
        <h1>Built by Saif Ali</h1>
      </footer>
    </div>
  );
}
