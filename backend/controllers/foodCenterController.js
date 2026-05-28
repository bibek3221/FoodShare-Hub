// controllers/foodCenterController.js
const FoodCenter = require("../models/FoodCenter");

// @desc    Create a new food center
// @route   POST /foodcenters
// @access  Public
const createFoodCenter = async (req, res) => {
  const { name, address, pincode, date, time, direction, centerID } = req.body;

  try {
    const newFoodCenter = new FoodCenter({
      name,
      address,
      pincode,
      date,
      time,
      direction, 
      centerID
    });

    await newFoodCenter.save();
    res.status(201).json(newFoodCenter);
  } catch (err) {
    res.status(500).json({ message: "Server error: " + err.message });
  }
};

// @desc    Get all future food centers sorted by date
// @route   GET /foodcenters
// @access  Public
const getAllFoodCenters = async (req, res) => {
  try {
    const currentDate = new Date(); // Get current date and time
    // console.log(currentDate)

    const centers = await FoodCenter.find({ date: { $lte: currentDate } })
      .sort({ date: 1 }); // 1 for ascending order, -1 for descending order

    res.status(200).json(centers);
  } catch (err) {
    res.status(500).json({ message: "Server error: " + err.message });
  }
};


// @desc    Get a single food center by ID
// @route   GET /foodcenters/:id
// @access  Public
const getFoodCenterBycenterID = async (req, res) => {
  const { centerID } = req.params;
  
  try {
    const center = await FoodCenter.find({centerID :centerID});
    
    if (!center) {
      return res.status(404).json({ message: "Food center not found" });
    }

    res.status(200).json(center);
  } catch (err) {
    res.status(500).json({ message: "Server error: " + err.message });
  }
};

// @desc    Update a food center by ID
// @route   PUT /foodcenters/:id
// @access  Public
const updateFoodCenter = async (req, res) => {
  const { id } = req.params;
  const { name, address, pincode, services, time, direction } = req.body;

  try {
    const updatedCenter = await FoodCenter.findByIdAndUpdate(
      id,
      { name, address, pincode, services, time, direction },
      { new: true, runValidators: true }
    );

    if (!updatedCenter) {
      return res.status(404).json({ message: "Food center not found" });
    }

    res.status(200).json(updatedCenter);
  } catch (err) {
    res.status(500).json({ message: "Server error: " + err.message });
  }
};

// @desc    Delete a food center by ID
// @route   DELETE /foodcenters/:id
// @access  Public
const deleteFoodCenter = async (req, res) => {
  const { id } = req.params;

  try {
    const deletedCenter = await FoodCenter.findByIdAndDelete(id);

    if (!deletedCenter) {
      return res.status(404).json({ message: "Food center not found" });
    }

    res.status(200).json({ message: "Food center deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error: " + err.message });
  }
};


module.exports = { createFoodCenter , getAllFoodCenters , getFoodCenterBycenterID , updateFoodCenter , deleteFoodCenter };
