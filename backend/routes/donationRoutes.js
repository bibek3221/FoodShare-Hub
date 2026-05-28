// routes/donationRoutes.js
const express = require("express");
const router = express.Router();
const { makeDonation , getAllDonors} = require("../controllers/donationController");
const upload = require('../middleware/Uploader')


// Route to make a donation
router.post("/donate",upload.single('profile_pic'), makeDonation);
router.get("/donate", getAllDonors);

module.exports = router;
