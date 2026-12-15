import express from "express";
import Application from "../models/Application.js";
import Company from "../models/Company.js";
import Interview from "../models/Interview.js";
import { protect } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = express.Router();
router.get("/summary", protect, asyncHandler(async (req, res) => {
  const owner = req.userId;
  const [totalCompanies, totalApplications, applications, upcomingInterviews] = await Promise.all([
    Company.countDocuments({ owner }),
    Application.countDocuments({ owner }),
    Application.find({ owner }).select("status"),
    Interview.find({ owner, date: { $gte: new Date() }, result: "Upcoming" }).sort({ date: 1 }).limit(5)
  ]);
  const statusCounts = {};
  for (const status of ["Applied", "Assessment", "Shortlisted", "Interview", "Selected", "Rejected"]) {
    statusCounts[status] = applications.filter(item => item.status === status).length;
  }
  res.json({ totalCompanies, totalApplications, statusCounts, upcomingInterviews });
}));
export default router;
