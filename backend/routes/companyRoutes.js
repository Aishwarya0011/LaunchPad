import express from "express";
import Company from "../models/Company.js";
import { protect } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = express.Router();
router.use(protect);

router.get("/", asyncHandler(async (req, res) => {
  const companies = await Company.find({ owner: req.userId }).sort({ createdAt: -1 });
  res.json(companies);
}));

router.post("/", asyncHandler(async (req, res) => {
  if (!req.body.name?.trim()) return res.status(400).json({ message: "Company name is required." });
  const company = await Company.create({ ...req.body, owner: req.userId });
  res.status(201).json(company);
}));

router.get("/:id", asyncHandler(async (req, res) => {
  const company = await Company.findOne({ _id: req.params.id, owner: req.userId });
  if (!company) return res.status(404).json({ message: "Company not found." });
  res.json(company);
}));

router.put("/:id", asyncHandler(async (req, res) => {
  const company = await Company.findOneAndUpdate(
    { _id: req.params.id, owner: req.userId },
    { $set: { name: req.body.name, website: req.body.website, location: req.body.location, industry: req.body.industry, description: req.body.description } },
    { new: true, runValidators: true }
  );
  if (!company) return res.status(404).json({ message: "Company not found." });
  res.json(company);
}));

router.delete("/:id", asyncHandler(async (req, res) => {
  const company = await Company.findOneAndDelete({ _id: req.params.id, owner: req.userId });
  if (!company) return res.status(404).json({ message: "Company not found." });
  res.json({ message: "Company deleted." });
}));

export default router;
