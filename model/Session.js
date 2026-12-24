import mongoose from "mongoose";

const SessionSchema = new mongoose.Schema(
  {
    pageId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Page",
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      trim: true,
      lowercase: true,
    },
    description: {
      type: String,
      default: "",
    },
    order: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },

    content: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },

    settings: {
      backgroundColor: {
        type: String,
        default: "",
      },
      backgroundImage: {
        type: String,
        default: "",
      },
      padding: {
        type: String,
        default: "20px",
      },
      margin: {
        type: String,
        default: "0px",
      },
      minHeight: {
        type: String,
        default: "",
      },
      customClass: {
        type: String,
        default: "",
      },
    },
  },
  { timestamps: true },
);

SessionSchema.index({ pageId: 1, order: 1 });
SessionSchema.index({ pageId: 1, slug: 1 });

export default mongoose.models.Session ||
  mongoose.model("Session", SessionSchema);
