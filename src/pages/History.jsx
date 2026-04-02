// History.jsx
import { useState } from "react";
import "./History.css";
import { useNavigate } from "react-router-dom";

const transactions = [
  {
    id: 1,
    desc: "Sent to Sola Ade",
    amount: "-₦2,500.00",
    time: "Just now",
    type: "sent",
  },
  {
    id: 2,
    desc: "Airtime recharge",
    amount: "-₦1,000.00",
    time: "12 min ago",
    type: "bill",
  },
  {
    id: 3,
    desc: "Salary credit",
    amount: "+₦120,000.00",
    time: "1 hour ago",
    type: "received",
  },
  {
    id: 4,
    desc: "Sent to Jide",
    amount: "-₦5,000.00",
    time: "3 hours ago",
    type: "sent",
  },
  {
    id: 5,
    desc: "Data purchase",
    amount: "-₦3,000.00",
    time: "5 hours ago",
    type: "bill",
  },
];

export default function History() {
  const [filter, setFilter] = useState("all");

  const filtered =
    filter === "all"
      ? transactions
      : transactions.filter((t) => t.type === filter);

  return (
    <div className="history-page">
      <div className="page-header">
        <h2>Transaction History</h2>
        <p>All your recent transfers, bills, and top‑ups</p>
      </div>

      {/* Tabs / filter */}
      <div className="history-filters">
        <button
          className={`filter-btn ${filter === "all" ? "active" : ""}`}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          className={`filter-btn ${filter === "sent" ? "active" : ""}`}
          onClick={() => setFilter("sent")}
        >
          Sent
        </button>
        <button
          className={`filter-btn ${filter === "received" ? "active" : ""}`}
          onClick={() => setFilter("received")}
        >
          Received
        </button>
        <button
          className={`filter-btn ${filter === "bill" ? "active" : ""}`}
          onClick={() => setFilter("bill")}
        >
          Bills
        </button>
      </div>

      {/* List */}
      <div className="transaction-list">
        {filtered.length === 0 ? (
          <p className="no-transactions">No transactions found</p>
        ) : (
          filtered.map((tx) => (
            <TransactionItem key={tx.id} tx={tx} />
          ))
        )}
      </div>
    </div>
  );
}

function TransactionItem({ tx }) {
  const isCredit = tx.amount.startsWith("+");
  const isBill = tx.type === "bill";

  return (
    <div className="transaction-item">
      <div className="transaction-left">
        <div className="transaction-desc">{tx.desc}</div>
        <div className="transaction-time">{tx.time}</div>
      </div>
      <div
        className={`transaction-amount ${isCredit ? "credit" : "debit"} ${
          isBill ? "bill-tag" : ""
        }`}
      >
        {tx.amount}
      </div>
    </div>
  );
}