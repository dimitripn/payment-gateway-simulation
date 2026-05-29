import crypto from "crypto";
import store from "../models/transaction.js";
import hmacService from "../utils/hmac.js";
import simulatorService from "./simulator.service.js";
//import transactionModel from "../models/transaction.js";
const uuidv4 = () => crypto.randomUUID();

const createPayment = (customerName, amount) => {
  if (!customerName || !amount) {
    throw new Error("customerName and amount required");
  }

  const orderId = uuidv4();
  const tx = store.create({
    orderId,
    customerName,
    amount: Number(amount),
    status: "PENDING",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    webhookReceived: false,
    providerStatus: null,
  });

  // Kick off the async mock provider flow
  simulatorService.simulatePayment(orderId, amount);

  return {
    orderId,
    status: "PENDING",
    paymentUrl: simulatorService.getFakePaymentUrl(orderId),
  };
};

const handleWebhook = (payload) => {
  const receivedSig = payload.headers["x-signature"];
  if (!receivedSig) {
    throw new Error("Missing signature");
  }

  const rawBody = JSON.stringify(payload.body);
  try {
    if (!hmacService.verify(rawBody, receivedSig)) {
      throw new Error("Invalid signature");
    }
  } catch {
    throw new Error("Signature error");
  }

  const { orderId, status, attempt } = payload.body;
  const tx = store.findById(orderId);
  if (!tx) {
    throw new Error("Transaction not found");
  }

  // idempotency — ignore duplicate webhook if already terminal
  if (tx.webhookReceived && tx.status !== "PENDING") {
    console.log(
      `[Webhook] Duplicate ignored for ${orderId} (attempt ${attempt})`,
    );
    return;
  }

  store.update(orderId, {
    status,
    providerStatus: status,
    webhookReceived: true,
    updatedAt: new Date().toISOString(),
  });

  console.log(
    `[Webhook] Processed for ${orderId} → ${status} (attempt ${attempt})`,
  );
};

const getAllTransactions = () => {
  return store.all().reverse(); // show latest first
};

const getTransactionById = (id) => {
  const tx = store.findById(id);
  if (!tx) {
    throw new Error("Transaction not found");
  }
  return tx;
};

const reconcileTransactions = () => {
  const all = store.all();
  const report = [];

  all.forEach((tx) => {
    const mismatch = tx.providerStatus && tx.status !== tx.providerStatus;

    if (mismatch) {
      store.update(tx.orderId, {
        status: tx.providerStatus,
        updatedAt: new Date().toISOString(),
      });
      report.push({
        orderId: tx.orderId,
        oldStatus: tx.status,
        newStatus: tx.providerStatus,
      });
    }
  });

  return { checked: all.length, reconciled: report.length, details: report };
};

export default {
  createPayment,
  handleWebhook,
  getAllTransactions,
  getTransactionById,
  reconcileTransactions,
};
