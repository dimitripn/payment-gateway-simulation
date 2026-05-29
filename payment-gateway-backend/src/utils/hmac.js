import crypto from "crypto";

const WEBHOOK_SECRET = "super_secret_key_123"; // shared secret wit

// Sign payload string
const sign = (payload) =>
  crypto.createHmac("sha256", WEBHOOK_SECRET).update(payload).digest("hex");

// Constant-time comparison to prevent timing attacks
const verify = (payload, receivedSig) => {
  const expected = sign(payload);
  return crypto.timingSafeEqual(
    Buffer.from(expected),
    Buffer.from(receivedSig),
  );
};

export default { sign, verify, WEBHOOK_SECRET };
