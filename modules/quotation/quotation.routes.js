
const express = require("express");
const router = express.Router();

const quotationController = require("./quotation.controller");

// View page
router.get("/", quotationController.quotationPage);

module.exports = router;