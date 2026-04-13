const express = require("express");

const {
  createEmployee,
  getEmployees,
} = require("../controllers/employeeController");

const router = express.Router();

router.route("/").get(getEmployees).post(createEmployee);

module.exports = router;
