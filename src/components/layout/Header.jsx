// Header.jsx
import { FaBell, FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom"; // ✅ Added import
import "./Header.css";

export default function Header() {
  const navigate = useNavigate(); // ✅ Added hook INSIDE component

  return (
    <header className="header">
      <div className="header-left">
        <h1 className="app-title">Opay Bank</h1>
      </div>
      <div className="header-right">
        <button 
          className="icon-btn"
          onClick={() => navigate("/notifications")}
        >
          <FaBell size={18} />
        </button>
        <button 
          className="icon-btn ml-2"
          onClick={() => navigate("/profile")}
        >
          <FaUserCircle size={18} />
        </button>
      </div>
    </header>
  );
}