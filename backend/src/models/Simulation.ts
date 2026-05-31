import mongoose, { Schema, Document } from "mongoose";

export interface ISimulation extends Document {
  userId: string;
  name: string;
  riskAversion: number;
  disasterProbability: number;
  disasterSize: number;
  premium: number;
  createdAt: Date;
}

const SimulationSchema = new Schema<ISimulation>(
  {
    userId: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
      default: "Equity Premium Simulation",
    },
    riskAversion: {
      type: Number,
      required: true,
    },
    disasterProbability: {
      type: Number,
      required: true,
    },
    disasterSize: {
      type: Number,
      required: true,
    },
    premium: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<ISimulation>("Simulation", SimulationSchema);
