import { useState } from "react";
import { createPayment } from "../api";

export default function CreatePaymentForm({ onCreated }) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async () => {
    if (!name || !amount) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const data = await createPayment(name, Number(amount));
      setResult(data);
      onCreated();       // refresh transaction list
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={card}>
      <h2 style={{ margin: "0 0 16px", fontSize: "1rem", fontWeight: 700, color: "#1e293b" }}>
        New Payment
      </h2>

      <div style={row}>
        <input
          style={input}
          placeholder="Customer name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          style={{ ...input, width: 120 }}
          placeholder="Amount (USD)"
          type="number"
          min="1"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button style={btn} onClick={handleSubmit} disabled={loading}>
          {loading ? "Creating…" : "Create Payment"}
        </button>
      </div>

      {result && (
        <div style={successBox}>
          <strong>Order created!</strong> ID: <code>{result.orderId}</code>
          <br />
          Fake URL: <a href={result.paymentUrl} target="_blank" rel="noreferrer">{result.paymentUrl}</a>
        </div>
      )}
      {error && <div style={errorBox}>{error}</div>}
    </div>
  );
}

const card = {
  background: "#fff",
  border: "1px solid #e2e8f0",
  borderRadius: 12,
  padding: "20px 24px",
  marginBottom: 24,
  boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
};
const row = { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" };
const input = {
  flex: 1,
  padding: "8px 12px",
  border: "1px solid #cbd5e1",
  borderRadius: 8,
  fontSize: "0.9rem",
  outline: "none",
  minWidth: 150,
};
const btn = {
  padding: "8px 20px",
  background: "#6366f1",
  color: "#fff",
  border: "none",
  borderRadius: 8,
  fontWeight: 700,
  cursor: "pointer",
  fontSize: "0.9rem",
  whiteSpace: "nowrap",
};
const successBox = {
  marginTop: 12,
  padding: "10px 14px",
  background: "#f0fdf4",
  border: "1px solid #bbf7d0",
  borderRadius: 8,
  fontSize: "0.85rem",
  color: "#166534",
};
const errorBox = {
  marginTop: 12,
  padding: "10px 14px",
  background: "#fff1f2",
  border: "1px solid #fecdd3",
  borderRadius: 8,
  fontSize: "0.85rem",
  color: "#9f1239",
};
