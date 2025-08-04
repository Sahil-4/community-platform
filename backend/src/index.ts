import express, { Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import { APIResponse } from "./utils/APIResponse.js";
import { connect } from "./database/index.js";
import authRoutes from "./routes/auth.routes.js";
import postsRoutes from "./routes/posts.routes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (_: Request, res: Response) => {
  res.status(200).send(new APIResponse(200, null, "server is up"));
});

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/posts", postsRoutes);

const PORT = process.env.PORT;

app.listen(PORT, async (err?: Error) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }

  await connect();
  console.info("server is up and running");
});
