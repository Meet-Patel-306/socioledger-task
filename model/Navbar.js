import mongoose from "mongoose";

const NavbarSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    url: {
      type: String,
      required: true,
      trim: true,
    },
    linkType: {
      type: String,
      enum: ["internal", "external"],
      default: "internal",
    },
    pageId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Page",
      default: null,
    },
    order: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    openInNewTab: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

NavbarSchema.index({ order: 1 });

export default mongoose.models.Navbar || mongoose.model("Navbar", NavbarSchema);
