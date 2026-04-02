// OtherServices.jsx
import { useNavigate } from "react-router-dom";
import "./OtherServices.css";

export default function OtherServices() {
  const navigate = useNavigate();

  return (
    <div className="other-services-page">
      <div className="page-header">
        <h2>Other Services</h2>
        <p>Access additional financial and utility services</p>
      </div>

      <div className="services-list">
        <div className="service-card">
          <h4>Loan Requests</h4>
          <p>Apply for quick, flexible loans.</p>
          <button
            className="btn-primary"
            onClick={() => navigate("/history")}
          >
            Apply Now
          </button>
        </div>

        <div className="service-card">
          <h4>Savings Goals</h4>
          <p>Create and grow your savings plans.</p>
          <button
            className="btn-primary"
            onClick={() => navigate("/wallet")}
          >
            View Savings
          </button>
        </div>

        <div className="service-card">
          <h4>Cards & Payments</h4>
          <p>Manage virtual and physical cards.</p>
          <button
            className="btn-primary"
            onClick={() => navigate("/profile")}
          >
            Manage Cards
          </button>
        </div>

        <div className="service-card">
          <h4>Customer Support</h4>
          <p>Get help with your account or transactions.</p>
          <button
            className="btn-primary"
            onClick={() => navigate("/profile")}
          >
            Contact Support
          </button>
        </div>
      </div>
    </div>
  );
}