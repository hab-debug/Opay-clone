// Login.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PinModal from "../components/PinModal";

export default function Login() {
  const [isPinModalOpen, setPinModalOpen] = useState(false);

  function handleLogin() {
    setPinModalOpen(true);
  }

  return (
    <div className="login">
      <div className="login-hero">
        <h2 className="login-title">Welcome back 👋</h2>
        <p className="login-subtitle">Enter your phone number to continue</p>
      </div>

      <div className="login-form">
        <input
          type="tel"
          placeholder="Phone number (08012345678)"
          className="login-input"
        />
        <button className="btn-primary" onClick={handleLogin}>
          Continue
        </button>
      </div>

      <PinModal
        isOpen={isPinModalOpen}
        onClose={() => setPinModalOpen(false)}
        title="Enter transaction PIN"
      />
    </div>
  );
}