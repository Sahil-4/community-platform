import { Router } from "express";
import {
  signup,
  login,
  getProfile,
  updateProfile,
  deleteProfile,
} from "../controllers/auth.controllers.js";
import { authenticate } from "../middleware/authenticate.middleware.js";

const router = Router();

router.post("/signup", signup);

router.post("/login", login);

router.get("/profile", authenticate, getProfile);

router.put("/profile", authenticate, updateProfile);

router.delete("/profile", authenticate, deleteProfile);

export default router;
