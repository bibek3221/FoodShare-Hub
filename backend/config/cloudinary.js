// config/cloudinary.js
const cloudinary = require('cloudinary').v2;
const dotenv = require('dotenv');

dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUDINARY_KEY,
  api_secret: process.env.CLOUDINARY_SECRET
});

// Test connection
cloudinary.api.ping()
  .then(result => console.log("Cloudinary is configured correctly"))
  .catch(error => console.error("Error connecting to Cloudinary:", error));

module.exports = cloudinary;