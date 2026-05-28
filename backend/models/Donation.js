// models/Donation.js
const mongoose = require("mongoose");

const DonationSchema = new mongoose.Schema({
  donorName: {
    type: String,
    required: true
  },
  amount: {
    type: Number,
    required: true,
  },
  time: {
    type: Date,
    default: Date.now,
  },
  profile_pic:{
    type:String,
    deafult:"",
  }, 
  order_id:{
    type:String,
  }
});

module.exports = mongoose.model("Donation", DonationSchema);
