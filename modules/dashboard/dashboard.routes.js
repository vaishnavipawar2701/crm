const express = require("express");
const router = express.Router();

const DashboardController = require("./dashboard.controller");

router.get("/", DashboardController.dashboardPage);

module.exports = router;