import express from "express";
import cors from "cors";
import router from "./src/routes/payment.route.js";

const app = express();

// app.use(
//   cors({
//     origin: "http://localhost:4001",
//     allowedHeaders: ["Content-Type", "Authorization"],
//   }),
// );

app.use(cors());

app.use(express.json());
app.use(router);

app.get("/test", (req, res) => {
  res.send("Welcome to the Todo App API");
});

export default app;
