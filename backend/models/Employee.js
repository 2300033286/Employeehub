import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
  employeeId: { type: String, required: true, unique: true, trim: true },
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, lowercase: true, trim: true },
  phone: { type: String, trim: true, default: "" },
  department: { type: String, required: true, trim: true },
  designation: { type: String, required: true, trim: true },
  salary: { type: Number, required: true, min: 0 },
  joiningDate: { type: Date, required: true },
  status: { type: String, enum: ["Active", "Inactive"], default: "Active" }
}, { timestamps: true });

export default mongoose.model("Employee", employeeSchema);
