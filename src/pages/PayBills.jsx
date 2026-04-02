// PayBills.jsx
import { useNavigate } from "react-router-dom";
import "./PayBills.css";

export default function PayBills() {
  const navigate = useNavigate();

  return (
    <div className="pay-bills-page">
      <div className="page-header">
        <h2>Pay Bills</h2>
        <p>Pay electricity, rent, and other bills securely</p>
      </div>

      <div className="pay-bills-form">
        <div className="form-group">
          <label>Biller</label>
          <select className="text-input">
            <option value="">Select biller</option>
            <option value="ikeja-electric">Ikeja Electric</option>
            <option value="eko-electric">Eko Electric</option>
            <option value="phcn">PHCN / Discos</option>
            <option value="rent">House Rent</option>
            <option value="dstv-rental">DSTV Rental</option>
            <option value="others">Others</option>
          </select>
        </div>
        <div className="form-group">
          <label>Account / Meter Number</label>
          <input
            type="text"
            placeholder="Enter account or meter number"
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
          Pay Bill
        </button>
      </div>
    </div>
  );
}