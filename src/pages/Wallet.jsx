// Wallet.jsx
import { useState } from "react";
import "./Wallet.css";

export default function Wallet() {
  const [balance] = useState("₦150,320.00");
  const [savings] = useState("₦45,000.00");

  const savingsPlans = [
    {
      name: "Holiday Fund",
      target: 100000,
      saved: 25000,
      monthly: 5000,
    },
    {
      name: "Emergency Fund",
      target: 200000,
      saved: 85000,
      monthly: 10000,
    },
    {
      name: "Car Down Payment",
      target: 500000,
      saved: 220000,
      monthly: 20000,
    },
  ];

  function getProgress(saved, target) {
    return (saved / target) * 100;
  }

  return (
    <div className="wallet-page">
      {/* Main wallet card */}
      <div className="wallet-card">
        <h3 className="wallet-title">Main Wallet</h3>
        <p className="wallet-balance">{balance}</p>
        <p className="wallet-caption">Your spend‑as‑you‑go balance</p>

        <div className="wallet-actions">
          <button className="wallet-btn">Top Up</button>
          <button className="wallet-btn">Withdraw</button>
        </div>
      </div>

      {/* Savings section */}
      <div className="wallet-section">
        <h4 className="section-title">Savings</h4>
        <p className="wallet-caption">
          Save automatically towards your goals.
        </p>

        <div className="savings-list">
          {savingsPlans.map((plan, idx) => (
            <div key={idx} className="savings-item">
              <div className="savings-header">
                <h5 className="savings-name">{plan.name}</h5>
                <span className="savings-amount">
                  ₦{plan.saved.toLocaleString()} / ₦{plan.target.toLocaleString()}
                </span>
              </div>

              <div className="savings-progress-wrapper">
                <div
                  className="savings-progress-bar"
                  style={{ width: `${getProgress(plan.saved, plan.target)}%` }}
                />
              </div>

              <div className="savings-footer">
                <span className="savings-rate">
                  ₦{plan.monthly.toLocaleString()} / month
                </span>
                <button className="view-btn">View</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}