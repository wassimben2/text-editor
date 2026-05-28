const express = require("express");
const router = express.Router();

const {
  registerController,
  verifyEmailController,
  loginController,
} = require("../controllers/authController");

router.post("/register", registerController);
router.get("/verify/:token", verifyEmailController);
router.post("/login", loginController);

module.exports = router;
