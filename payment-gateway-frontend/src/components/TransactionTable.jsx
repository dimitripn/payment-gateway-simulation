import StatusBadge from "./StatusBadge";

export default function TransactionTable({ transactions, onSelect }) {
  if (transactions.length === 0) {
    return (
      <div style={empty}>No transactions yet. Create one above ↑</div>
    );
  }

  return (
    <div style={wrapper}>
      <table style={table}>
        <thead>
          <tr style={headRow}>
            {["Order ID", "Customer", "Amount", "Status", "Webhook", "Created"].map((h) => (
              <th key={h} style={th}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx) => (
            <tr
              key={tx.orderId}
              style={bodyRow}
              onClick={() => onSelect(tx)}
            >
              <td style={td}><code style={{ fontSize: "0.78rem" }}>{tx.orderId.slice(0, 8)}…</code></td>
              <td style={td}>{tx.customerName}</td>
              <td style={td}>${tx.amount.toFixed(2)}</td>
              <td style={td}><StatusBadge status={tx.status} /></td>
              <td style={td}>
                <span style={{ color: tx.webhookReceived ? "#10b981" : "#94a3b8", fontSize: "0.8rem" }}>
                  {tx.webhookReceived ? "✓ Received" : "Waiting…"}
                </span>
              </td>
              <td style={td}>{new Date(tx.createdAt).toLocaleTimeString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const wrapper = { overflowX: "auto", borderRadius: 12, border: "1px solid #e2e8f0", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" };
const table  = { width: "100%", borderCollapse: "collapse", background: "#fff" };
const headRow= { background: "#f8fafc" };
const th     = { padding: "10px 16px", textAlign: "left", fontSize: "0.75rem", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.05em", borderBottom: "1px solid #e2e8f0" };
const bodyRow= { cursor: "pointer", transition: "background 0.15s" };
const td     = { padding: "12px 16px", borderBottom: "1px solid #f1f5f9", fontSize: "0.875rem", color: "#334155" };
const empty  = { textAlign: "center", padding: 40, color: "#94a3b8", fontSize: "0.9rem" };
