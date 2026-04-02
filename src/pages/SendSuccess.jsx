// SendSuccess.jsx
import { useNavigate } from "react-router-dom";
import "./SendSuccess.css";

export default function SendSuccess() {
  const location = useLocation();
  const state = location.state || {};

  const recipient = state.recipient || "Sola Ade";
  const amount = parseFloat(state.amount || 1500).toLocaleString();

  return (
    <div className="send-success-page">
      <div className="success-card">
        <div className="success-icon">✅</div>

        <h2 className="success-title">Transfer Successful</h2>
        <p className="success-message">
          Your money has been sent safely.
        </p>

        <div className="success-details">
          <div className="detail-row">
            <span className="label">To</span>
            <span className="value">{recipient}</span>
          </div>
          <div className="detail-row">
            <span className="label">Amount</span>
            <span className="value">₦{amount}</span>
          </div>
        </div>

        <div className="success-actions">
          <button className="btn-outline">
            View Transaction
          </button>
          <button
            className="btn-primary"
            onClick={() => {
              window.history.back();
            }}
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}