import mongoose, { Schema, Document } from "mongoose";

export interface ICommunityPost extends Document {
  userId: string;
  authorName: string;
  title: string;
  content: string;
  createdAt: Date;
}

const CommunityPostSchema = new Schema<ICommunityPost>(
  {
    userId: {
      type: String,
      required: true,
    },
    authorName: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<ICommunityPost>(
  "CommunityPost",
  CommunityPostSchema
);
