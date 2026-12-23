import mongoose from "mongoose";

const elementSchema = new mongoose.Schema({
  rowstart: { type: String, required: true },
  rowend: { type: String, required: true },
  colstart: { type: String, required: true },
  colend: { type: String, required: true },
  istext: { type: Boolean, required: true },
  isimage: { type: Boolean, required: true },
  text: { type: String, default: "" },
  textbold: { type: String, default: "700" },
  bgcolor: { type: String, default: "#000000" },
  textcolor: { type: String, default: "#000000" },
  textsize: { type: String, default: "16" },
  imageurl: { type: String },
});
const sessionSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    element: [elementSchema],
    order: { type: Number, require: true },
  },
  { timestamps: true },
);

export default mongoose.models.session ||
  mongoose.model("Session", sessionSchema);
