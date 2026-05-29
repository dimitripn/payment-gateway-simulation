import { useState, useEffect, useCallback } from "react";
import { getTransactions, reconcile } from "./api";
import CreatePaymentForm from "./components/CreatePaymentForm";
import TransactionTable from "./components/TransactionTable";
import TransactionDetail from "./components/TransactionDetail";

import "./App.css";

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [selected, setSelected] = useState(null);
  const [reconcileResult, setReconcileResult] = useState(null);
  const [lastRefresh, setLastRefresh] = useState(null);

  const refresh = useCallback(async () => {
    const data = await getTransactions();
    setTransactions(data);
    setLastRefresh(new Date().toLocaleTimeString());
  }, []);

  // Auto-refresh every 3 seconds
  useEffect(() => {
    refresh();

    const interval = setInterval(refresh, 3000);

    return () => clearInterval(interval);
  }, [refresh]);

  const handleReconcile = async () => {
    const result = await reconcile();

    setReconcileResult(result);

    refresh();

    setTimeout(() => {
      setReconcileResult(null);
    }, 5000);
  };

  const pendingCount = transactions.filter(
    (t) => t.status === "PENDING",
  ).length;

  return (
    <div className="shell">
      {/* Header */}
      <header className="header">
        <div>
          <h1 className="logo">⚡ PayGate</h1>
          <span className="subtitle">Mock Payment Gateway</span>
        </div>

        <div className="header-actions">
          {pendingCount > 0 && (
            <span className="pending-badge">{pendingCount} pending</span>
          )}

          <span className="refresh-label">Auto-refresh · {lastRefresh}</span>

          <button className="reconcile-btn" onClick={handleReconcile}>
            Reconcile
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="main">
        <CreatePaymentForm onCreated={refresh} />

        {reconcileResult && (
          <div className="reconcile-box">
            Reconciliation complete — checked {reconcileResult.checked} tx,
            fixed <strong>{reconcileResult.fixed}</strong> mismatch(es).
          </div>
        )}

        <div className="table-header">
          <h2 className="section-title">
            Transactions ({transactions.length})
          </h2>
        </div>

        <TransactionTable transactions={transactions} onSelect={setSelected} />
      </main>

      <TransactionDetail tx={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
