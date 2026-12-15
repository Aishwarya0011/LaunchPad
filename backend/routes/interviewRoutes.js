import express from "express";
import Interview from "../models/Interview.js";
import Application from "../models/Application.js";
import { protect } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = express.Router();
router.use(protect);

router.get("/", asyncHandler(async (req, res) => {
  const rows = await Interview.find({ owner: req.userId }).sort({ date: 1 });
  res.json(rows);
}));

router.post("/", asyncHandler(async (req, res) => {
  const { application, date, round } = req.body;
  if (!application || !date) return res.status(400).json({ message: "Application and date are required." });
  const app = await Application.findOne({ _id: application, owner: req.userId }).populate("company", "name");
  if (!app) return res.status(400).json({ message: "Choose one of your applications." });
  const row = await Interview.create({
    owner: req.userId, application, date, round,
    companyName: app.company.name, role: app.role,
    result: req.body.result || "Upcoming", notes: req.body.notes || ""
  });
  res.status(201).json(row);
}));

router.put("/:id", asyncHandler(async (req, res) => {
  const updates = {};
  for (const key of ["date", "round", "result", "notes"]) {
    if (req.body[key] !== undefined) updates[key] = req.body[key];
  }
  const row = await Interview.findOneAndUpdate(
    { _id: req.params.id, owner: req.userId }, updates, { new: true, runValidators: true }
  );
  if (!row) return res.status(404).json({ message: "Interview not found." });
  res.json(row);
}));

router.delete("/:id", asyncHandler(async (req, res) => {
  const row = await Interview.findOneAndDelete({ _id: req.params.id, owner: req.userId });
  if (!row) return res.status(404).json({ message: "Interview not found." });
  res.json({ message: "Interview deleted." });
}));

export default router;
