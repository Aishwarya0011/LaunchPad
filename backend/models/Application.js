import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  company: { type: mongoose.Schema.Types.ObjectId, ref: "Company", required: true },
  role: { type: String, required: true, trim: true },
  status: {
    type: String,
    enum: ["Applied", "Assessment", "Shortlisted", "Interview", "Selected", "Rejected"],
    default: "Applied"
  },
  appliedDate: { type: Date, default: Date.now },
  notes: { type: String, trim: true, default: "" }
}, { timestamps: true });

export default mongoose.model("Application", applicationSchema);
