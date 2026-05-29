// Simple in-memory store — resets on server restart
const transactions = [];

const findById = (id) => transactions.find((t) => t.orderId === id);

const create = (tx) => {
  transactions.push(tx);
  return tx;
};

const update = (id, patch) => {
  const idx = transactions.findIndex((t) => t.orderId === id);
  if (idx === -1) return null;
  transactions[idx] = { ...transactions[idx], ...patch };
  return transactions[idx];
};

const all = () => [...transactions];

export default { findById, create, update, all };
