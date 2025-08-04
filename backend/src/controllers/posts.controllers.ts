import { Request, Response } from "express";
import Post from "../models/post.model.js";
import { APIResponse } from "../utils/APIResponse.js";

export const getAllPosts = async (req: Request, res: Response) => {
  try {
    const posts = await Post.find().populate("author", "username email").sort({ createdAt: -1 });
    res.status(200).send(new APIResponse(200, posts, "posts fetched successfully"));
  } catch (error) {
    res.status(500).send(new APIResponse(500, null, "unable to fetch posts"));
  }
};

export const createPost = async (req: Request, res: Response) => {
  try {
    const user_id = req.user_id;
    const { content } = req.body;

    if (!user_id) {
      res.status(401).send(new APIResponse(401, null, "unauthorized"));
      return;
    }

    if (!content?.trim()) {
      res.status(400).send(new APIResponse(400, null, "content is required"));
      return;
    }

    const newPost = await Post.create({ content, author: user_id });
    const populatedPost = await newPost.populate("author", "username email");

    res.status(201).send(new APIResponse(201, populatedPost, "post created successfully"));
  } catch (error) {
    res.status(500).send(new APIResponse(500, null, "unable to create post"));
  }
};

export const updatePost = async (req: Request, res: Response) => {
  try {
    const user_id = req.user_id;
    const { id } = req.params;
    const { content } = req.body;

    if (!user_id) {
      res.status(401).send(new APIResponse(401, null, "unauthorized"));
      return;
    }

    if (!content?.trim()) {
      res.status(400).send(new APIResponse(400, null, "content is required"));
      return;
    }

    const post = await Post.findById(id);
    if (!post) {
      res.status(404).send(new APIResponse(404, null, "post not found"));
      return;
    }

    if (post.author.toString() !== user_id) {
      res.status(403).send(new APIResponse(403, null, "forbidden: not your post"));
      return;
    }

    post.content = content;
    await post.save();

    const updatedPost = await Post.findById(id).populate("author", "username email");

    res.status(200).send(new APIResponse(200, updatedPost, "post updated successfully"));
  } catch (error) {
    res.status(500).send(new APIResponse(500, null, "unable to update post"));
  }
};

export const deletePost = async (req: Request, res: Response) => {
  try {
    const user_id = req.user_id;
    const { id } = req.params;

    if (!user_id) {
      res.status(401).send(new APIResponse(401, null, "unauthorized"));
      return;
    }

    const post = await Post.findById(id);
    if (!post) {
      res.status(404).send(new APIResponse(404, null, "post not found"));
      return;
    }

    if (post.author.toString() !== user_id) {
      res.status(403).send(new APIResponse(403, null, "forbidden: not your post"));
      return;
    }

    await Post.findByIdAndDelete(id);
    res.status(200).send(new APIResponse(200, null, "post deleted successfully"));
  } catch (error) {
    res.status(500).send(new APIResponse(500, null, "unable to delete post"));
  }
};
