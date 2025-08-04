import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { APIResponse } from "../utils/APIResponse.js";

export const authenticate = (req: Request, res: Response, next: NextFunction) => {
  try {
    const authToken = req.header("auth_token") as string;

    const payload = jwt.verify(authToken, String(process.env.JWT_SECRET)) as {
      _id: string;
      username: string;
    };

    req.user_id = payload._id;

    next();
  } catch (error: any) {
    console.error(error);
    res.status(401).send(new APIResponse(401, null, "failed to authenticate auth token"));
  }
};
