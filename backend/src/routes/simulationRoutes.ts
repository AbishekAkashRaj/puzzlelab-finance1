import express from "express";
import Simulation from "../models/Simulation";
import { protect, AuthRequest } from "../middleware/authMiddleware";

const router = express.Router();

router.post("/", protect, async (req: AuthRequest, res) => {
  try {
    const simulation = await Simulation.create({
      ...req.body,
      userId: req.user?.id,
    });

    res.status(201).json(simulation);
  } catch (error) {
    res.status(500).json({ message: "Failed to save simulation", error });
  }
});

router.get("/leaderboard/top", async (req, res) => {
  try {
    const leaderboard = await Simulation.find()
      .sort({ premium: -1 })
      .limit(10);

    res.json(leaderboard);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch leaderboard",
      error,
    });
  }
});

router.get("/", protect, async (req: AuthRequest, res) => {
  try {
    const simulations = await Simulation.find({ userId: req.user?.id }).sort({
      createdAt: -1,
    });

    res.json(simulations);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch simulations", error });
  }
});

router.delete("/:id", protect, async (req: AuthRequest, res) => {
  try {
    const deletedSimulation = await Simulation.findOneAndDelete({
      _id: req.params.id,
      userId: req.user?.id,
    });

    if (!deletedSimulation) {
      return res.status(404).json({ message: "Simulation not found" });
    }

    res.json({ message: "Simulation deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete simulation", error });
  }
});

export default router;
