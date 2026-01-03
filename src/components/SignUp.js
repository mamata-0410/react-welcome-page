import { useState } from "react";
import "./SignUp.css";

export default function SignUp() {
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Sign Up Successful!");
  };

  return (
    <div className="app-container">
      <div className="card">
        <div className="top-bar">
          <span className="close">✕</span>
          <a href="https://chatgpt.com/c/695907e8-017c-8320-800c-77208749c7ba" className="login-link">Login</a>
        </div>
        <h1 className="logo">
          Kosh <span>Capital</span>
        </h1>
        <h2>Sign Up</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Name" required />
          <input type="email" placeholder="Email" required />
          <input type="text" placeholder="Citizenship number" required />
          <div className="password-box">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          <button type="submit" className="signup-btn">
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
}