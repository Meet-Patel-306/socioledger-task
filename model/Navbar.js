import mongoose from "mongoose";

const NavbarSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    url: { type: String, required: true },
  },
  { timestamps: true },
);

export default mongoose.models.Navbar || mongoose.model("Navbar", NavbarSchema);
