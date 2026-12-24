import mongoose from "mongoose";

const MediaSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    url: {
      type: String,
      required: true,
    },
    fileType: {
      type: String,
      enum: ["image", "video", "document"],
      default: "image",
    },
    mimeType: {
      type: String,
      default: "",
    },
    size: {
      type: Number,
      default: 0,
    },
    alt: {
      type: String,
      default: "",
    },
    storageProvider: {
      type: String,
      default: "other",
    },
    storageFileId: {
      type: String,
      default: "",
    },
    width: {
      type: Number,
      default: null,
    },
    height: {
      type: Number,
      default: null,
    },
    uploadedBy: {
      type: String,
      default: "",
    },
  },
  { timestamps: true },
);

MediaSchema.index({ fileType: 1, createdAt: -1 });

export default mongoose.models.Media || mongoose.model("Media", MediaSchema);
