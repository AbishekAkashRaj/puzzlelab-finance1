import mongoose, { Schema, Document } from "mongoose";

export interface IActivityLog extends Document {
  userId?: string;
  userName?: string;
  userEmail?: string;
  role?: string;
  action: string;
  details?: string;
  createdAt: Date;
}

const ActivityLogSchema = new Schema<IActivityLog>(
  {
    userId: String,
    userName: String,
    userEmail: String,
    role: String,
    action: {
      type: String,
      required: true,
    },
    details: String,
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IActivityLog>("ActivityLog", ActivityLogSchema);
