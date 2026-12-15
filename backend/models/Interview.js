import mongoose from "mongoose";

const interviewSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  application: { type: mongoose.Schema.Types.ObjectId, ref: "Application", required: true },
  companyName: { type: String, required: true },
  role: { type: String, required: true },
  date: { type: Date, required: true },
  round: { type: String, default: "Technical Round" },
  result: { type: String, enum: ["Upcoming", "Pending", "Passed", "Failed"], default: "Upcoming" },
  notes: { type: String, default: "" }
}, { timestamps: true });

export default mongoose.model("Interview", interviewSchema);
