import express from "express";
import Employee from "../models/Employee.js";

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const { search = "", department = "", status = "" } = req.query;
    const filter = {};
    if (search) filter.$or = [
      { name: { $regex: search, $options: "i" } },
      { employeeId: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } }
    ];
    if (department) filter.department = department;
    if (status) filter.status = status;
    const employees = await Employee.find(filter).sort({ createdAt: -1 });
    res.json(employees);
  } catch (error) { next(error); }
});

router.get("/stats", async (_req, res, next) => {
  try {
    const [total, active, inactive, departments] = await Promise.all([
      Employee.countDocuments(),
      Employee.countDocuments({ status: "Active" }),
      Employee.countDocuments({ status: "Inactive" }),
      Employee.distinct("department")
    ]);
    res.json({ total, active, inactive, departmentCount: departments.length });
  } catch (error) { next(error); }
});

router.get("/:id", async (req, res, next) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) return res.status(404).json({ message: "Employee not found" });
    res.json(employee);
  } catch (error) { next(error); }
});

router.post("/", async (req, res, next) => {
  try {
    const required = ["employeeId", "name", "email", "department", "designation", "salary", "joiningDate"];
    const missing = required.filter((key) => req.body[key] === undefined || String(req.body[key]).trim() === "");
    if (missing.length) return res.status(400).json({ message: `Required fields: ${missing.join(", ")}` });
    const employee = await Employee.create(req.body);
    res.status(201).json(employee);
  } catch (error) { next(error); }
});

router.put("/:id", async (req, res, next) => {
  try {
    const employee = await Employee.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true
    });
    if (!employee) return res.status(404).json({ message: "Employee not found" });
    res.json(employee);
  } catch (error) { next(error); }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);
    if (!employee) return res.status(404).json({ message: "Employee not found" });
    res.json({ message: "Employee deleted successfully" });
  } catch (error) { next(error); }
});

export default router;
