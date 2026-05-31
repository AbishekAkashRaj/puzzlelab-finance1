import ActivityLog from "../models/ActivityLog";
import { emitActivityLog } from "./socket";

export async function logActivity(data: {
  userId?: string;
  userName?: string;
  userEmail?: string;
  role?: string;
  action: string;
  details?: string;
}) {
  try {
    const log = await ActivityLog.create(data);
    emitActivityLog(log);
  } catch (error) {
    console.error("Activity log failed:", error);
  }
}
