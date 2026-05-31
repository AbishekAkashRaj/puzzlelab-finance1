import express from "express";
import jwt from "jsonwebtoken";
import User from "../models/User";
import CommunityPost from "../models/CommunityPost";
import Simulation from "../models/Simulation";
import ActivityLog from "../models/ActivityLog";

const router = express.Router();

async function adminOnly(req: any, res: any, next: any) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token" });
    }

    const token = authHeader.split(" ")[1];

    const decoded: any = jwt.verify(
      token,
      process.env.JWT_SECRET || "puzzlelab_super_secret_key"
    );

    const user = await User.findById(decoded.id);

    if (!user || user.role !== "admin") {
      return res.status(403).json({ message: "Admin access only" });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
}

router.get("/stats", adminOnly, async (req, res) => {
  const users = await User.countDocuments();
  const posts = await CommunityPost.countDocuments();
  const simulations = await Simulation.countDocuments();
  const activities = await ActivityLog.countDocuments();

  res.json({ users, posts, simulations, activities });
});

router.get("/activity", adminOnly, async (req, res) => {
  const logs = await ActivityLog.find().sort({ createdAt: -1 }).limit(50);
  res.json(logs);
});

router.get("/users", adminOnly, async (req, res) => {
  const users = await User.find().select("-password").sort({ createdAt: -1 });
  res.json(users);
});

router.get("/posts", adminOnly, async (req, res) => {
  const posts = await CommunityPost.find().sort({ createdAt: -1 });
  res.json(posts);
});

router.delete("/users/:id", adminOnly, async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  await Simulation.deleteMany({ userId: req.params.id });
  await CommunityPost.deleteMany({ userId: req.params.id });

  res.json({ message: "User and related data deleted" });
});

router.delete("/posts/:id", adminOnly, async (req, res) => {
  await CommunityPost.findByIdAndDelete(req.params.id);
  res.json({ message: "Post deleted by admin" });
});

export default router;
