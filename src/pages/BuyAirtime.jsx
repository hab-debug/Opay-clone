// BuyAirtime.jsx
import { useNavigate } from "react-router-dom";
import "./BuyAirtime.css";

export default function BuyAirtime() {
  const navigate = useNavigate();

  return (
    <div className="buy-airtime-page">
      <div className="page-header">
        <h2>Buy Airtime</h2>
        <p>Purchase airtime for any Nigerian network</p>
      </div>

      <div className="buy-airtime-form">
        <div className="form-group">
          <label>Phone Number</label>
          <input
            type="text"
            placeholder="08012345678"
            className="text-input"
          />
        </div>
        <div className="form-group">
          <label>Amount (₦)</label>
          <input
            type="number"
            placeholder="0.00"
            className="text-input"
          />
        </div>
        <button
          className="btn-primary full-width"
          onClick={() => navigate("/history")}
        >
          Buy Airtime
        </button>
      </div>
    </div>
  );
}