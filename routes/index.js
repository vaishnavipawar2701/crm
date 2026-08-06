const express = require("express");
const router = express.Router();

const adminDashboard = require("../modules/dashboard/dashboard.routes");

router.use("/dashboard", adminDashboard);

module.exports = router;