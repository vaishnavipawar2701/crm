const express = require("express");
const router = express.Router();


const authRoutes = require("../modules/auth/auth.routes");
const adminDashboard = require("../modules/dashboard/dashboard.routes");
const leads = require("../modules/leads/leads.routes");
const quotation = require("../modules/quotation/quotation.routes");



// Login route
router.use("/", authRoutes);


// Other modules
router.use("/dashboard", adminDashboard);
router.use("/leads", leads);
router.use("/quotation", quotation);


module.exports = router;lo