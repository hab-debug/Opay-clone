// Sidebar.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaHome, FaExchangeAlt, FaHistory, FaWallet, FaUser } from "react-icons/fa";

export default function Sidebar({ isCollapsed = true }) {
  const navigate = useNavigate();
  const [activePath, setActivePath] = useState(window.location.pathname);

  const menuItems = [
    { icon: FaHome, label: "Home", path: "/" },
    { icon: FaExchangeAlt, label: "Transfer", path: "/transfer" },
    { icon: FaHistory, label: "History", path: "/history" },
    { icon: FaWallet, label: "Wallet", path: "/wallet" },
    { icon: FaUser, label: "Profile", path: "/profile" },
  ];

  return (
    <nav className={`sidebar-nav ${isCollapsed ? "collapsed" : "expanded"}`}>
      <ul className="sidebar-list">
        {menuItems.map((item) => (
          <li
            key={item.path}
            className={`sidebar-item ${activePath === item.path ? "active" : ""}`}
            onClick={() => {
              navigate(item.path);
              setActivePath(item.path);
            }}
          >
            <div className="sidebar-link">
              <item.icon size={20} />
              <span className="sidebar-label">{item.label}</span>
            </div>
          </li>
        ))}
      </ul>
    </nav>
  );
}