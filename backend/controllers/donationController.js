
// controllers/donationController.js

const Donation = require("../models/Donation");
const cloudinary = require('../config/cloudinary');

// @desc    Make a donation
// @route   POST /donate
// @access  Public
const makeDonation = async (req, res) => {
  const { donorName, amount, order_id } = req.body;
  
  // Set default values
  const defaultName = "Anonymous";
  const defaultImage = "https://res.cloudinary.com/dndqpr3wv/image/upload/v1732730907/y4impdu2mlcsxficjnft.png"; // Replace with an actual default image URL

  try {
    let imageUrl = defaultImage;

    if (req.file) {
      // Upload image to Cloudinary
      const result = await new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream((error, result) => {
          if (error) {
            return reject(error);
          }
          resolve(result);
        }).end(req.file.buffer);
      });
      imageUrl = result.secure_url; // Use the uploaded image URL
    } 

    // Use donorName or default if not provided
    const finalDonorName = donorName || defaultName;

    // Create a new donation entry
    const uploadData = new Donation({
      donorName: finalDonorName,        // Mapping donorName to name field
      amount,
      order_id,
      profile_pic: imageUrl,      // Mapping image to profile_pic field
    });

    await uploadData.save();

    res.json({
      message: "Donation successfully recorded",
      profile_pic: imageUrl,      // Send back the URL of the profile picture
    });
  } catch (error) {
    if (!res.headersSent) {
      res.status(500).send({ error: error.message });
    } else {
      console.error("Error occurred after headers were sent:", error.message);
    }
  }
};


// @desc    Get all donors
// @route   GET /donors
// @access  Public
const getAllDonors = async (req, res) => {
  try {

    const donors = await Donation.find();
    res.status(200).json(donors);
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};


module.exports = { makeDonation , getAllDonors};
