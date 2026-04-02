// Notifications.jsx
import { useState } from "react";
import { FaCheckCircle, FaExclamationTriangle, FaInfoCircle } from "react-icons/fa";
import "./Notifications.css";
import { useNavigate } from "react-router-dom";

export default function Notifications() {
  const [notifications] = useState([
    {
      id: 1,
      title: "Salary Received",
      time: "2 mins ago",
      amount: "+ ₦150,000",
      type: "success",
      icon: FaCheckCircle
    },
    {
      id: 2,
      title: "Grocery Shopping",
      time: "14 mins ago",
      amount: "- ₦20,000",
      type: "expense",
      icon: FaExclamationTriangle
    },
    {
      id: 3,
      title: "Transfer to Mobee",
      time: "1 hour ago",
      amount: "- ₦10,000",
      type: "transfer",
      icon: FaExclamationTriangle
    },
    {
      id: 4,
      title: "Account Verified",
      time: "Yesterday",
      type: "info",
      icon: FaInfoCircle
    }
  ]);

  return (
    <div className="notifications-page">
      <div className="notifications-header">
        <h1>Notifications</h1>
        <span className="notification-count">4</span>
      </div>
      
      <div className="notifications-list">
        {notifications.map((notif) => (
          <div key={notif.id} className={`notification-item ${notif.type}`}>
            <notif.icon className="notification-icon" />
            <div className="notification-content">
              <div className="notification-title">{notif.title}</div>
              {notif.amount && <div className="notification-amount">{notif.amount}</div>}
              <div className="notification-time">{notif.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}