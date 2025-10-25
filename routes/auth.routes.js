const express = require("express");

const {
  renderLogin,
  renderRegister,
  register,
  login,
  logout
} = require("../controllers/auth.controller.js");

const router = express.Router();

// Routes
router.get("/", renderLogin);
router.get("/register", renderRegister);
router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);

module.exports = router;
