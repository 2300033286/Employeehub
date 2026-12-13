import express from "express";
import Department from "../models/Department.js";

const router = express.Router();

router.get("/", async (_req, res, next) => {
  try { res.json(await Department.find().sort({ name: 1 })); }
  catch (error) { next(error); }
});

router.post("/", async (req, res, next) => {
  try {
    if (!req.body.name?.trim()) return res.status(400).json({ message: "Department name is required" });
    const department = await Department.create({ name: req.body.name.trim(), description: req.body.description || "" });
    res.status(201).json(department);
  } catch (error) { next(error); }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const department = await Department.findByIdAndDelete(req.params.id);
    if (!department) return res.status(404).json({ message: "Department not found" });
    res.json({ message: "Department deleted" });
  } catch (error) { next(error); }
});

export default router;
