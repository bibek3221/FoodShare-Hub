// models/FoodCenter.js
const mongoose = require("mongoose");

const FoodCenterSchema = new mongoose.Schema({
  name: {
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
  centerID:{
    type:String,
    required:true, 
  } ,
  date:{
    type : String ,
  },
  time: {
    type: String,
    required: true,
  },
  direction: {
    type: String,
    required: true,
  },
  approved: {
    type: Boolean,
    default: false, // To track whether a center is approved by the admin
  },
});

module.exports = mongoose.model("FoodCenter", FoodCenterSchema);
