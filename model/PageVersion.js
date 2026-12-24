import mongoose from "mongoose";

const PageVersionSchema = new mongoose.Schema(
  {
    pageId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Page",
      required: true,
    },
    version: {
      type: Number,
      required: true,
    },
    snapshot: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
    note: {
      type: String,
      default: "",
    },
    createdBy: {
      type: String,
      default: "",
    },
  },
  { timestamps: true },
);

PageVersionSchema.index({ pageId: 1, version: -1 });

export default mongoose.models.PageVersion ||
  mongoose.model("PageVersion", PageVersionSchema);
