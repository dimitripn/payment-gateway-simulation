import axios from "axios";
import hmacService from "../utils/hmac.js";

const WEBHOOK_URL = "http://localhost:4000/webhook";
const RETRY_COUNT = 2; // duplicate webhook simulation

const simulatePayment = async (orderId, amount) => {
  const delay = 3000 + Math.random() * 2000; // 3–5 s

  setTimeout(async () => {
    // 80% chance success, 20% failure — realistic simulation
    const status = Math.random() < 0.8 ? "SUCCESS" : "FAILED";

    for (let attempt = 1; attempt <= RETRY_COUNT; attempt++) {
      const payload = JSON.stringify({ orderId, status, amount, attempt });
      const signature = hmacService.sign(payload);

      try {
        await axios.post(WEBHOOK_URL, JSON.parse(payload), {
          headers: {
            "x-signature": signature,
            "Content-Type": "application/json",
          },
        });
        console.log(`[Provider] Webhook sent (attempt ${attempt}) → ${status}`);
      } catch (error) {
        console.error(
          `[Provider] Webhook attempt ${attempt} failed:`,
          error.message,
        );
      }

      // Small gap between retries
      if (attempt < RETRY_COUNT) await sleep(1000);
    }
  }, delay);
};

const getFakePaymentUrl = (orderId) =>
  `https://mock-provider.local/pay/${orderId}`;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export default {
  simulatePayment,
  getFakePaymentUrl,
};
