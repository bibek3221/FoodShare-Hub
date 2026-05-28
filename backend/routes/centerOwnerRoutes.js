
const express = require("express");
const router = express.Router();
const { registerCenterOwner ,resetPassword, getAllCenterOwners ,verifyEmail ,forgotPassword , getCenterOwnerDetails , deleteFoodCenter , login , updateCenterOwner} = require("../controllers/centerOwnerController");
const upload = require("../middleware/Uploader");


router.post("/CenterOwnerRegistration",upload.single('image'), registerCenterOwner);

router.patch('/CenterOwnerUpdate/:centerID', upload.single('image'),updateCenterOwner);

router.get('/centerOwners', getAllCenterOwners);

router.get('/centerOwner/:centerID', getCenterOwnerDetails);

router.delete('/centerOwner/:centerID', deleteFoodCenter);

router.post("/forgotpassword", forgotPassword);

router.get("/verify-email", verifyEmail);

router.post('/reset-password', resetPassword);

router.post("/login", login);



module.exports = router;
