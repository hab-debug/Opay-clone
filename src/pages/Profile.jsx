// Profile.jsx
import { useState } from "react";
import "./Profile.css";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const [kycLevel] = useState("Level 2");
  const [phone] = useState("+234 801 234 5678");
  const [email] = useState("habeeb@example.com");
  const [balance] = useState("₦150,320.00");

  const menuItems = [
    { label: "Personal Info", icon: "👤" },
    { label: "KYC Verification", icon: "✅" },
    { label: "Security & PIN", icon: "🔐" },
    { label: "Notifications", icon: "🔔" },
    { label: "Help & Support", icon: "❓" },
    { label: "Logout", icon: "🚪", destructive: true },
  ];

  return (
    <div className="profile-page">
      {/* Header / user card */}
      <div className="profile-header">
        <div className="profile-avatar">
          <span className="avatar-initial">H</span>
        </div>
        <div className="profile-info">
          <h2 className="profile-name">Habeeb Ade</h2>
          <p className="kyc-level">
            <b>KYC:</b> {kycLevel}
          </p>
          <p className="balance">
            Balance: <b>{balance}</b>
          </p>
        </div>
      </div>

      {/* Contact info block */}
      <div className="profile-section">
        <h4 className="section-title">Contact Information</h4>
        <div className="contact-row">
          <span className="label">Phone</span>
          <span className="value">{phone}</span>
        </div>
        <div className="contact-row">
          <span className="label">Email</span>
          <span className="value">{email}</span>
        </div>
      </div>

      {/* Menu items */}
      <div className="profile-section">
        <h4 className="section-title">Settings</h4>
        <div className="menu-list">
          {menuItems.map((item, idx) => (
            <button
              key={idx}
              className={`menu-item ${item.destructive ? "destructive" : ""}`}
              onClick={() => {
                if (item.label === "Logout") {
                  alert("Logged out successfully ✅");
                }
              }}
            >
              <span className="menu-icon">{item.icon}</span>
              <span className="menu-label">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}