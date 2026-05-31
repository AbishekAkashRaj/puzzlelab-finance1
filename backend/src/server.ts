import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import http from "http";
import { connectDB } from "./config/db";
import simulationRoutes from "./routes/simulationRoutes";
import authRoutes from "./routes/authRoutes";
import communityRoutes from "./routes/communityRoutes";
import adminRoutes from "./routes/adminRoutes";
import { initSocket } from "./utils/socket";

dotenv.config();

const app = express();
const server = http.createServer(app);

app.use(cors());
app.use(express.json());

connectDB();

initSocket(server);

app.get("/", (req, res) => {
  res.json({ message: "PuzzleLab Finance backend is running" });
});

app.use("/api/simulations", simulationRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/community", communityRoutes);
app.use("/api/admin", adminRoutes);

const PORT = Number(process.env.PORT) || 5050;

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on http://127.0.0.1:${PORT}`);
});
