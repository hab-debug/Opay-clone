// Dashboard.jsx
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();

  const actions = [
    {
      icon: "💸",
      label: "Send Money",
      path: "/send-money",
    },
    {
      icon: "💳",
      label: "Buy Airtime",
      path: "/buy-airtime",
    },
    {
      icon: "📶",
      label: "Buy Data",
      path: "/buy-data",
    },
    {
      icon: "📺",
      label: "Pay TV",
      path: "/pay-tv",
    },
    {
      icon: "📊",
      label: "Pay Bills",
      path: "/pay-bills",
    },
    {
      icon: "🔧",
      label: "Other Services",
      path: "/other-services",
    },
  ];

  const transactions = [
    {
      desc: "Fuel purchase",
      time: "11:42",
      amount: "₦3,200.00",
      type: "debit",
    },
    {
      desc: "Grocery shopping",
      time: "Yesterday",
      amount: "₦5,000.00",
      type: "debit",
    },
    {
      desc: "Salary received",
      time: "Mar 30",
      amount: "₦150,000.00",
      type: "credit",
    },
    {
      desc: "Send money to Habeeb",
      time: "Mar 29",
      amount: "₦10,000.00",
      type: "debit",
    },
  ];

  return (
    <div className="dashboard">
      {/* Balance card */}
      <div className="balance-card">
        <div className="balance-top">
          <div className="balance-label">Total Balance</div>
          <div className="balance-amount">₦150,320.00</div>
        </div>
        <div className="balance-bottom">
          <button
            className="btn-primary"
            onClick={() => navigate("/wallet")}
          >
            View Wallet
          </button>
        </div>
      </div>

      {/* Quick Actions Grid */}
      <div className="quick-actions-grid">
        {actions.map((action) => (
          <div
            key={action.path}
            className="action-card"
            onClick={() => navigate(action.path)}
            role="button"
            tabIndex="0"
          >
            <div className="action-icon">{action.icon}</div>
            <span className="action-label">{action.label}</span>
          </div>
        ))}
      </div>

      {/* Recent Transactions */}
      <div className="recent-transactions">
        <div className="section-heading">Recent Transactions</div>
        {transactions.map((tx, idx) => (
          <div key={idx} className="transaction-item">
            <div className="transaction-left">
              <div className="transaction-desc">{tx.desc}</div>
              <div className="transaction-time">{tx.time}</div>
            </div>
            <div className="transaction-amount">
              <span className={`transaction-amount ${tx.type}`}>
                {tx.amount}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}