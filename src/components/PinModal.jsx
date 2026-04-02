// PinModal.jsx
import { useState } from "react";
import "./PinModal.css";

export default function PinModal({ isOpen, onClose, title = "Enter PIN", onSubmit }) {
  const [pin, setPin] = useState("");

  function handleDigit(digit) {
    if (pin.length < 6) {
      setPin((p) => p + digit);
    }
  }

  function handleBackspace() {
    setPin((p) => p.slice(0, -1));
  }

  function handleSubmit() {
    if (pin.length === 6) {
      onSubmit?.();
      onClose();
      setPin("");
    }
  }

  if (!isOpen) return null;

  return (
    <div className="pin-modal-overlay" onClick={onClose}>
      <div className="pin-modal" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <header className="pin-modal-header">
          <h3>{title}</h3>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </header>

        {/* Main content */}
        <div className="pin-modal-body">
          <div className="pin-indicator">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className={`pin-dot ${i < pin.length ? "filled" : ""}`}
              />
            ))}
          </div>

          <p className="pin-instruction">Enter your 6‑digit security PIN</p>

          {/* Keypad */}
          <div className="pin-keypad">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, "clear", 0, "enter"].map((key) => {
              if (key === "clear") {
                return (
                  <button
                    key="clear"
                    className="keypad-btn clear"
                    onClick={handleBackspace}
                  >
                    ←
                  </button>
                );
              }
              if (key === "enter") {
                return (
                  <button
                    key="enter"
                    className="keypad-btn enter"
                    onClick={handleSubmit}
                  >
                    ✅
                  </button>
                );
              }
              return (
                <button
                  key={key}
                  className="keypad-btn digit"
                  onClick={() => handleDigit(key)}
                >
                  {key}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}