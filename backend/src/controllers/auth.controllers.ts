import { Request, Response } from "express";
import { APIResponse } from "../utils/APIResponse.js";
import User from "../models/user.model.js";

export const signup = async (req: Request, res: Response) => {
  try {
    const { email, username, password } = req.body;
    if (!email?.trim() || !username?.trim() || !password?.trim()) {
      res.status(400).send(new APIResponse(400, null, "email, username, password is required"));
      return;
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      res.status(409).send(new APIResponse(409, null, "user already exists"));
      return;
    }

    const user = await User.create({
      username,
      email,
      password,
    });

    const token = user.generateAuthToken();

    const data = {
      _id: user._id,
      username: user.username,
      email: user.email,
      token,
    };

    res.status(200).send(new APIResponse(200, data, "signup successful"));
  } catch (error) {
    res.status(500).send(new APIResponse(500, null, "unable to signup"));
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email?.trim() || !password?.trim()) {
      res.status(400).send(new APIResponse(400, null, "email, password is required"));
      return;
    }

    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      res.status(404).send(new APIResponse(404, null, "user does not exists"));
      return;
    }

    const passwordCheck = await existingUser.comparePassword(password);

    if (!passwordCheck) {
      res.status(401).send(new APIResponse(401, null, "invalid login credentials"));
      return;
    }

    const token = existingUser.generateAuthToken();

    const data = {
      _id: existingUser._id,
      username: existingUser.username,
      email: existingUser.email,
      token,
    };

    res.status(200).send(new APIResponse(200, data, "signup successful"));
  } catch (error) {
    res.status(500).send(new APIResponse(500, null, "unable to signup"));
  }
};

export const getProfile = async (req: Request, res: Response) => {
  try {
    const user_id = req.user_id;
    if (!user_id) {
      res.status(401).send(new APIResponse(401, null, "unauthorized"));
      return;
    }

    const user = await User.findById(user_id).select("-password");
    if (!user) {
      res.status(404).send(new APIResponse(404, null, "user not found"));
      return;
    }

    res.status(200).send(new APIResponse(200, user, "profile fetched"));
  } catch (error) {
    res.status(500).send(new APIResponse(500, null, "unable to fetch profile"));
  }
};

export const updateProfile = async (req: Request, res: Response) => {
  try {
    const user_id = req.user_id;
    if (!user_id) {
      res.status(401).send(new APIResponse(401, null, "unauthorized"));
      return;
    }

    const { username, email, password } = req.body;

    const updateData: Partial<{ username: string; email: string; password: string }> = {};
    if (username?.trim()) updateData.username = username;
    if (email?.trim()) updateData.email = email;
    if (password?.trim()) updateData.password = password;

    const user = await User.findById(user_id);
    if (!user) {
      res.status(404).send(new APIResponse(404, null, "user not found"));
      return;
    }

    Object.assign(user, updateData);
    await user.save();

    const updatedData = {
      _id: user._id,
      username: user.username,
      email: user.email,
    };

    res.status(200).send(new APIResponse(200, updatedData, "profile updated successfully"));
  } catch (error) {
    res.status(500).send(new APIResponse(500, null, "unable to update profile"));
  }
};

export const deleteProfile = async (req: Request, res: Response) => {
  try {
    const user_id = req.user_id;
    if (!user_id) {
      res.status(401).send(new APIResponse(401, null, "unauthorized"));
      return;
    }

    const deleted = await User.findByIdAndDelete(user_id);
    if (!deleted) {
      res.status(404).send(new APIResponse(404, null, "user not found"));
      return;
    }

    res.status(200).send(new APIResponse(200, null, "profile deleted successfully"));
  } catch (error) {
    res.status(500).send(new APIResponse(500, null, "unable to delete profile"));
  }
};
