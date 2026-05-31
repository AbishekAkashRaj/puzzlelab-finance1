import express from "express";
import CommunityPost from "../models/CommunityPost";
import { protect, AuthRequest } from "../middleware/authMiddleware";

const router = express.Router();

router.post("/", protect, async (req: AuthRequest, res) => {
  try {
    const { title, content, authorName } = req.body;

    const post = await CommunityPost.create({
      userId: req.user?.id,
      authorName,
      title,
      content,
    });

    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ message: "Failed to create post", error });
  }
});

router.get("/", async (req, res) => {
  try {
    const posts = await CommunityPost.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch posts", error });
  }
});

router.delete("/:id", protect, async (req: AuthRequest, res) => {
  try {
    const deletedPost = await CommunityPost.findOneAndDelete({
      _id: req.params.id,
      userId: req.user?.id,
    });

    if (!deletedPost) {
      return res.status(404).json({ message: "Post not found or not yours" });
    }

    res.json({ message: "Post deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete post", error });
  }
});

export default router;
