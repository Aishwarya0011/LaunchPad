import express from "express";
import Application from "../models/Application.js";
import Company from "../models/Company.js";
import { protect } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = express.Router();
router.use(protect);

router.get("/", asyncHandler(async (req, res) => {
  const filter = { owner: req.userId };
  if (req.query.status) filter.status = req.query.status;
  const rows = await Application.find(filter).populate("company", "name").sort({ createdAt: -1 });
  res.json(rows);
}));

router.post("/", asyncHandler(async (req, res) => {
  const { company, role } = req.body;
  if (!company || !role?.trim()) return res.status(400).json({ message: "Company and role are required." });
  const ownedCompany = await Company.findOne({ _id: company, owner: req.userId });
  if (!ownedCompany) return res.status(400).json({ message: "Choose a company from your company list." });
  const row = await Application.create({ ...req.body, owner: req.userId });
  res.status(201).json(await row.populate("company", "name"));
}));

router.put("/:id", asyncHandler(async (req, res) => {
  const updates = {};
  for (const key of ["company", "role", "status", "appliedDate", "notes"]) {
    if (req.body[key] !== undefined) updates[key] = req.body[key];
  }
  if (updates.company) {
    const ownedCompany = await Company.findOne({ _id: updates.company, owner: req.userId });
    if (!ownedCompany) return res.status(400).json({ message: "Invalid company." });
  }
  const row = await Application.findOneAndUpdate(
    { _id: req.params.id, owner: req.userId }, updates, { new: true, runValidators: true }
  ).populate("company", "name");
  if (!row) return res.status(404).json({ message: "Application not found." });
  res.json(row);
}));

router.delete("/:id", asyncHandler(async (req, res) => {
  const row = await Application.findOneAndDelete({ _id: req.params.id, owner: req.userId });
  if (!row) return res.status(404).json({ message: "Application not found." });
  res.json({ message: "Application deleted." });
}));

export default router;
