
const express = require("express");
const router = express.Router();
const { registerUser, loginUser} = require("../controllers/authController");

// POST to register a new center owner
router.post("/register", registerUser);

// POST to login a user
router.post("/login", loginUser);



module.exports = router;