const Employee = require("../models/Employee");
const asyncHandler = require("../utils/asyncHandler");

const getEmployees = asyncHandler(async (req, res) => {
  const employees = await Employee.find();
  res.status(200).json(employees);
});

const createEmployee = asyncHandler(async (req, res) => {
  const employee = await Employee.create(req.body);
  res.status(201).json(employee);
});

module.exports = {
  getEmployees,
  createEmployee,
};
