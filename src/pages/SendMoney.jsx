
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PinModal from "../components/PinModal";
import "./SendMoney.css";

export default function SendMoney() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    recipient: "",
    amount: "",
    note: "",
  });

  const [isPinModalOpen, setPinModalOpen] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function handleConfirm() {
    if (!form.recipient) {
      alert("Please enter recipient’s phone number or account");
      return;
    }
    if (!form.amount || parseFloat(form.amount) <= 0) {
      alert("Please enter a valid amount");
      return;
    }
    setPinModalOpen(true);
  }

  function handlePinSuccess() {
    navigate("/send-success", {
      state: {
        recipient: form.recipient,
        amount: form.amount,
      },
    });
  }

  return (
    <div className="send-money-page">
      <div className="page-header">
        <h2>Send Money</h2>
        <p>Make fast, secure transfers to accounts or phone numbers</p>
      </div>

      <div className="send-money-form">
        <div className="form-group">
          <label>Recipient</label>
          <input
            type="text"
            name="recipient"
            placeholder="Enter phone number or account"
            value={form.recipient}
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

      <PinModal
        isOpen={isPinModalOpen}
        onClose={() => setPinModalOpen(false)}
        title="Confirm payment"
        onSubmit={handlePinSuccess}
      />
    </div>
  );
}