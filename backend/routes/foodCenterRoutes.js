// routes/foodCenterRoutes.js
const express = require("express");
const router = express.Router();
const {  createFoodCenter ,getAllFoodCenters , getFoodCenterBycenterID , updateFoodCenter , deleteFoodCenter } = require("../controllers/foodCenterController");
 

// Route to create a food center
router.post("/foodcenters", createFoodCenter);

// Route to get all food centers
router.get("/foodcenters", getAllFoodCenters);

// Route to get a food center by ID
router.get("/foodcenters/:centerID", getFoodCenterBycenterID);

// Route to update a food center by ID
router.put("/foodcenters/:id", updateFoodCenter);

// Route to delete a food center by ID
router.delete("/foodcenters/:id", deleteFoodCenter);

module.exports = router;
