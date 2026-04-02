// Transfer.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PinModal from "../components/PinModal";
import "./Transfer.css";

export default function Transfer() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    bank: "",
    accountNumber: "",
    amount: "",
    note: "",
  });

  const [isPinModalOpen, setPinModalOpen] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function handleConfirm() {
    if (!form.bank) {
      alert("Please select a bank");
      return;
    }
    if (!form.accountNumber) {
      alert("Please enter account number");
      return;
    }
    if (!form.amount || parseFloat(form.amount) <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    setPinModalOpen(true);
  }

  function handlePinSuccess() {
    alert(
      `₦${parseFloat(form.amount).toLocaleString()} sent to ${
        form.accountNumber
      } (${form.bank}) ✅`
    );
    setPinModalOpen(false);
  }

  return (
    <div className="transfer-page">
      <div className="page-header">
        <h2>Transfer Money</h2>
        <p>Send to any Nigerian bank account</p>
      </div>

      <div className="transfer-form">
        <div className="form-group">
          <label>Bank</label>
          <select
            name="bank"
            value={form.bank}
            onChange={handleChange}
            className="select-input"
          >
            <option value="">Select bank</option>
            <option value="GTBank">GTBank</option>
            <option value="Access Bank">Access Bank</option>
            <option value="Zenith Bank">Zenith Bank</option>
            <option value="USSD Bank">First Bank</option>
            <option value="FCMB">FCMB</option>
            <option value="Wema Bank">Wema Bank</option>
            <option value="Others">Others</option>
          </select>
        </div>

        <div className="form-group">
          <label>Account Number</label>
          <input
            type="text"
            name="accountNumber"
            placeholder="0123456789"
            value={form.accountNumber}
            onChange={handleChange}
            className="text-input"
          />
        </div>

        <div className="form-group">
          <label>Amount (₦)</label>
          <input
            type="number"
            name="amount"
            placeholder="0.00"
            value={form.amount}
            onChange={handleChange}
            className="text-input"
          />
        </div>

        <div className="form-group">
          <label>Optional note</label>
          <input
            type="text"
            name="note"
            placeholder="e.g. For rent, food, etc."
            value={form.note}
            onChange={handleChange}
            className="text-input"
          />
        </div>

        <button
          className="btn-primary full-width"
          onClick={handleConfirm}
        >
          Confirm Transfer
        </button>
      </div>

      {/* PIN modal */}
      <PinModal
        isOpen={isPinModalOpen}
        onClose={() => setPinModalOpen(false)}
        title="Confirm transfer"
        onSubmit={handlePinSuccess}
      />
    </div>
  );
}