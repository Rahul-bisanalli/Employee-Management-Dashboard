const mongoose = require("mongoose");

const EmployeeSchema = new mongoose.Schema(
  {
    name: String,
    role: String,
    salary: Number,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Employee", EmployeeSchema);
