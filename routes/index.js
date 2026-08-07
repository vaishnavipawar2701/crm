const express = require("express");
const router = express.Router();

const adminDashboard = require("../modules/dashboard/dashboard.routes");
const leads = require("../modules/leads/leads.routes");
const quotation = require("../modules/quotation/quotation.routes");



router.use("/dashboard", adminDashboard);
router.use("/leads", leads);
router.use("/quotation", quotation);

module.exports = router;