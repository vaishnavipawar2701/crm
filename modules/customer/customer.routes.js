const express = require("express");
const router = express.Router();

const CustomerController = require("./customer.controller");

router.get("/", CustomerController.customerPage);

module.exports = router;