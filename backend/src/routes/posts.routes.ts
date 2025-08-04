import { Router } from "express";
import {
  getAllPosts,
  createPost,
  updatePost,
  deletePost,
} from "../controllers/posts.controllers.js";
import { authenticate } from "../middleware/authenticate.middleware.js";

const router = Router();

router.get("/", getAllPosts);

router.post("/", authenticate, createPost);

router.put("/:id", authenticate, updatePost);

router.delete("/:id", authenticate, deletePost);

export default router;
