// BuyData.jsx
import { useNavigate } from "react-router-dom";
import "./BuyData.css";

export default function BuyData() {
  const navigate = useNavigate();

  return (
    <div className="buy-data-page">
      <div className="page-header">
        <h2>Buy Data</h2>
        <p>Purchase internet data for any Nigerian network</p>
      </div>

      <div className="buy-data-form">
        <div className="form-group">
          <label>Phone Number</label>
          <input
            type="text"
            placeholder="08012345678"
            className="text-input"
          />
        </div>
        <div className="form-group">
          <label>Data Plan</label>
          <select className="text-input">
            <option value="">Select a data plan</option>
            <option value="100mb">100 MB</option>
            <option value="350mb">350 MB</option>
            <option value="750mb">750 MB</option>
            <option value="1.5gb">1.5 GB</option>
            <option value="3gb">3 GB</option>
          </select>
        </div>
        <button
          className="btn-primary full-width"
          onClick={() => navigate("/history")}
        >
          Buy Data
        </button>
      </div>
    </div>
  );
}