const express = require("express");
const router = express.Router();

const {
  registerController,
  verifyEmailController,
} = require("../controllers/registerController");

router.post("/register", registerController);
router.get("/verify/:token", verifyEmailController);

module.exports = router;
