import axios from "axios";

const api = axios.create({ baseURL: "http://localhost:4000" });

export const createPayment = (customerName, amount) =>
  api.post("/create-payment", { customerName, amount }).then((r) => r.data);

export const getTransactions = () =>
  api.get("/transactions").then((r) => r.data);

export const getTransaction = (id) =>
  api.get(`/transactions/${id}`).then((r) => r.data);

export const reconcile = () => api.post("/reconcile").then((r) => r.data);
