const express = require("express");
const router = express.Router();

const AuthController = require("./auth.controller");


router.get("/", AuthController.loginPage);

router.post("/login", AuthController.login);


module.exports = router;