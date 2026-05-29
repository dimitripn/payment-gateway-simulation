import paymentService from "../services/payment.service.js";

const createPayment = (req, res) => {
  try {
    const { customerName, amount } = req.body;
    const transaction = paymentService.createPayment(customerName, amount);
    res.status(201).json(transaction);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const handleWebhook = (req, res) => {
  try {
    paymentService.handleWebhook(req);
    res.json({ message: "Webhook processed" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const getAllTransactions = (req, res) => {
  const transactions = paymentService.getAllTransactions();
  res.json(transactions);
};

const getTransactionById = (req, res) => {
  try {
    const { id } = req.params;
    const transaction = paymentService.getTransactionById(id);
    res.json(transaction);
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
};

const reconcile = (req, res) => {
  const report = paymentService.reconcileTransactions();
  res.json(report);
};

export default {
  createPayment,
  getAllTransactions,
  getTransactionById,
  handleWebhook,
  reconcile,
};
