import { Router } from "express";
import {
  createUser,
  loginUser,
  logoutUser,
  getCurrentUser,
} from "../controllers/users.controllers.js";
import { validateInfo } from "../middlewares/user.middleware.js";

const router = Router();

router.post("/register", validateInfo, createUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);
router.get("/me", getCurrentUser);

export default router;
