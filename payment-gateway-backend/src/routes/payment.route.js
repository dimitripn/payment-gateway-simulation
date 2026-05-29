import { Router } from "express";
import controller from "../controllers/payment.controller.js";

const router = Router();

router.post("/create-payment", controller.createPayment);
router.post("/webhook", controller.handleWebhook);
router.get("/transactions", controller.getAllTransactions);
router.get("/transactions/:id", controller.getTransactionById);
router.post("/reconcile", controller.reconcile);

export default router;
