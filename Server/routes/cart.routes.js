import { Router } from "express";
import {
  getCartItems,
  addItemToCart,
  updateCartItem,
  removeItemFromCart,
  clearCart,
} from "../controllers/cart.controllers.js";
import { authenticateToken } from "../middlewares/auth.middleware.js";

const router = Router();

router.use(authenticateToken);

router.get("/", getCartItems);
router.post("/", addItemToCart);
router.delete("/", clearCart);
router.patch("/:itemId", updateCartItem);
router.delete("/:itemId", removeItemFromCart);

export default router;
