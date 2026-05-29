import StatusBadge from "./StatusBadge";

export default function TransactionDetail({ tx, onClose }) {
  if (!tx) return null;

  const fields = [
    ["Order ID",         tx.orderId],
    ["Customer",         tx.customerName],
    ["Amount",           `$${tx.amount.toFixed(2)}`],
    ["Status",           <StatusBadge status={tx.status} />],
    ["Provider Status",  tx.providerStatus || "—"],
    ["Webhook Received", tx.webhookReceived ? "Yes" : "No"],
    ["Created",          new Date(tx.createdAt).toLocaleString()],
    ["Updated",          new Date(tx.updatedAt).toLocaleString()],
  ];

  return (
    <div style={overlay} onClick={onClose}>
      <div style={modal} onClick={(e) => e.stopPropagation()}>
        <div style={modalHead}>
          <span style={{ fontWeight: 700, fontSize: "1rem" }}>Transaction Detail</span>
          <button style={closeBtn} onClick={onClose}>✕</button>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <tbody>
            {fields.map(([label, value]) => (
              <tr key={label}>
                <td style={labelCell}>{label}</td>
                <td style={valueCell}>{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const overlay = { position: "fixed", inset: 0, background: "rgba(15,23,42,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 };
const modal   = { background: "#fff", borderRadius: 14, width: "100%", maxWidth: 480, boxShadow: "0 20px 60px rgba(0,0,0,0.2)", overflow: "hidden" };
const modalHead = { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px", borderBottom: "1px solid #e2e8f0", color: "#1e293b" };
const closeBtn  = { background: "none", border: "none", cursor: "pointer", fontSize: "1rem", color: "#64748b" };
const labelCell = { padding: "10px 20px", fontSize: "0.8rem", fontWeight: 600, color: "#64748b", width: "40%", borderBottom: "1px solid #f1f5f9" };
const valueCell = { padding: "10px 20px", fontSize: "0.875rem", color: "#1e293b", borderBottom: "1px solid #f1f5f9", wordBreak: "break-all" };
