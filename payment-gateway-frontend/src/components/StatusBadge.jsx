const colors = {
  PENDING:  { bg: "#fff8e1", color: "#f59e0b", border: "#fde68a" },
  SUCCESS:  { bg: "#ecfdf5", color: "#10b981", border: "#a7f3d0" },
  FAILED:   { bg: "#fff1f2", color: "#f43f5e", border: "#fecdd3" },
};

export default function StatusBadge({ status }) {
  const s = colors[status] || colors.PENDING;
  return (
    <span style={{
      padding: "3px 10px",
      borderRadius: "999px",
      fontSize: "0.72rem",
      fontWeight: 700,
      letterSpacing: "0.05em",
      background: s.bg,
      color: s.color,
      border: `1px solid ${s.border}`,
      textTransform: "uppercase",
    }}>
      {status}
    </span>
  );
}
