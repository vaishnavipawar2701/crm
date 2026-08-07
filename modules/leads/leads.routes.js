


const express = require("express");
const router = express.Router();

const LeadsController = require("./leads.controller");

// View page
router.get("/", LeadsController.leadsPage);

module.exports = router;