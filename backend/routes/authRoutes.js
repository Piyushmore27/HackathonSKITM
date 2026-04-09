const express = require("express");
const router = express.Router();

const { githubLogin } = require("../controllers/authController"); // ✅ FIX

router.get("/github", githubLogin); // ✅ function pass ho raha hai

module.exports = router;