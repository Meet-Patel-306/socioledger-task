import mongoose from "mongoose";

const ElementSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    type: {
      type: String,
      enum: [
        "container",
        "section",
        "heading",
        "text",
        "image",
        "button",
        "cards",
        "video",
      ],
      required: true,
    },
    description: {
      type: String,
      default: "",
    },
    content: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    isReusable: {
      type: Boolean,
      default: true,
    },
    createdBy: {
      type: String,
      default: "",
    },
  },
  { timestamps: true },
);

export default mongoose.models.Element ||
  mongoose.model("Element", ElementSchema);
