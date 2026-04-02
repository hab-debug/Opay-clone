// PayTV.jsx
import { useNavigate } from "react-router-dom";
import "./PayTV.css";

export default function PayTV() {
  const navigate = useNavigate();

  return (
    <div className="pay-tv-page">
      <div className="page-header">
        <h2>Pay TV</h2>
        <p>Subscribe or renew your cable TV account</p>
      </div>

      <div className="pay-tv-form">
        <div className="form-group">
          <label>Provider</label>
          <select className="text-input">
            <option value="">Select provider</option>
            <option value="dstv">DStv</option>
            <option value="gotv">GOtv</option>
            <option value="startimes">StarTimes</option>
            <option value="others">Others</option>
          </select>
        </div>
        <div className="form-group">
          <label>Smart Card / Decoder Number</label>
          <input
            type="text"
            placeholder="e.g. BQ12345678"
            className="text-input"
          />
        </div>
        <div className="form-group">
          <label>Subscription Plan</label>
          <select className="text-input">
            <option value="">Select plan</option>
            <option value="basic">Basic</option>
            <option value="standard">Standard</option>
            <option value="premium">Premium</option>
          </select>
        </div>
        <button
          className="btn-primary full-width"
          onClick={() => navigate("/history")}
        >
          Pay TV Subscription
        </button>
      </div>
    </div>
  );
}