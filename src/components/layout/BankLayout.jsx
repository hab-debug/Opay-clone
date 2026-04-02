// BankLayout.jsx
import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import BottomNav from "./BottomNav";
import "./BankLayout.css";

export default function BankLayout() {
  const [isMobile, setIsMobile] = useState(false);

  // Detect if we’re on mobile (small screen)
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const handleResize = () => setIsMobile(mq.matches);
    handleResize();
    mq.addEventListener("change", handleResize);
    return () => mq.removeEventListener("change", handleResize);
  }, []);

  return (
    <div className="app-shell">
      <Header />

      <div className="main-layout">
        {/* Sidebar: only on larger screens */}
        {!isMobile && (
          <aside className="sidebar-layout">
            <Sidebar />
          </aside>
        )}

        {/* Main content */}
        <main className="main-content-layout">
          <Outlet />
        </main>
      </div>

      {/* BottomNav: only on mobile */}
      <div className="bottom-nav-layout">
        {isMobile ? <BottomNav /> : null}
      </div>
    </div>
  );
}