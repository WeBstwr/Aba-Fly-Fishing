import { Router } from "express";
import { createOrder, getOrders } from "../controllers/orders.controllers.js";
import { authenticateToken } from "../middlewares/auth.middleware.js";

const router = Router();

router.use(authenticateToken);

router.get("/", getOrders);
router.post("/", createOrder);

export default router;
