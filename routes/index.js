const express = require("express");
const router = express.Router();

const adminDashboard = require("../modules/dashboard/dashboard.routes");
const customerRoutes = require("../modules/customer/customer.routes");

router.use("/dashboard", adminDashboard);
router.use("/customers", customerRoutes);

module.exports = router;