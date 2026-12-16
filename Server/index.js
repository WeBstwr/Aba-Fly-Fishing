import "dotenv/config";
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import usersRouter from "./routes/users.routes.js";
import cartRouter from "./routes/cart.routes.js";
import ordersRouter from "./routes/orders.routes.js";

const PORT = process.env.PORT || 8080;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";

if (!process.env.JWT_SECRET) {
  console.error("JWT_SECRET is missing from Server/.env");
  process.exit(1);
}

const app = express();

app.use(
  cors({
    origin: CLIENT_URL.split(",").map((url) => url.trim()),
    methods: ["GET", "POST", "PATCH", "DELETE"],
    credentials: true,
  }),
);
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

app.get("/api/health", (req, res) => {
  res.status(200).json({ success: true, message: "ok" });
});

app.use("/api/users", usersRouter);
app.use("/api/cart", cartRouter);
app.use("/api/orders", ordersRouter);

app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// Catches anything a route throws or passes to next(err).
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ success: false, message: "Internal Error" });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
