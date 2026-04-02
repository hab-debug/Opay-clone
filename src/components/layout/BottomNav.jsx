// BottomNav.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaHome, FaExchangeAlt, FaHistory, FaWallet, FaUser } from "react-icons/fa";

export default function BottomNav() {
  const navigate = useNavigate();
  const [activePath, setActivePath] = useState(window.location.pathname);

  const menuItems = [
    { icon: FaHome, label: "Home", path: "/" },
    { icon: FaExchangeAlt, label: "Transfer", path: "/transfer" },
    { icon: FaHistory, label: "History", path: "/history" },
    { icon: FaWallet, label: "Wallet", path: "/wallet" },
    { icon: FaUser, label: "Profile", path: "/profile" },
  ];

  const handleClick = (path) => {
    navigate(path);
    setActivePath(path);
  };

  const handleKeyPress = (e, path) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleClick(path);
    }
  };

  return (
    <nav className="bottom-nav">
      {menuItems.map((item) => (
        <div
          key={item.path}
          className={`bottom-tab ${activePath === item.path ? "active" : ""}`}
          role="button"
          tabIndex={0}
          onClick={() => handleClick(item.path)}
          onKeyDown={(e) => handleKeyPress(e, item.path)}
          aria-label={`Navigate to ${item.label}`}
        >
          <item.icon size={18} />
          <span className="bottom-label">{item.label}</span>
        </div>
      ))}
    </nav>
  );
}