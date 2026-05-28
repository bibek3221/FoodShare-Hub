const mongoose = require("mongoose");
const { v4: uuidv4 } = require("uuid");

const CenterOwnerSchema = new mongoose.Schema({
  ownerName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  mobileNumber: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  centerName: {
    type: String,
    required: true,
  },
  address: {
    type: String,
    required: true,
  },
  pincode: {
    type: String,
    required: true,
  },
  services: {
    type: [String],
    required: true,
  },
  centerID: {
    type: String,
    default: uuidv4, 
  },
  image: {
    type: String,
    default:
      "https://goldsmithwebb-opticians.co.uk/wp-content/uploads/2023/02/933-9332131_profile-picture-default-png-42.jpg", // Store photo URL or file path
  },
  isVerified: {
    type: Boolean,
    default: false, // Initially false until email is verified
  },
  verificationToken: {
    type: String, // Store email verification token
  },
  resetPasswordToken:{ 
    type: String,
  },
  resetPasswordExpires:{
     type: Date,
  },
});

module.exports = mongoose.model("CenterOwner", CenterOwnerSchema);
