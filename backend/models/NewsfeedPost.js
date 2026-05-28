// models/NewsfeedPost.js
const mongoose = require("mongoose");

const NewsfeedPostSchema = new mongoose.Schema({
  title: {
    type: String,
    required: false,
  },
  picture: {
    type: [String], // URL or file path to the image
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  ownerName: {
    type: String,
    required: true,
  },
  profile_pic:{
    type: String,
  },
  centerID :{
    type:String,
    required :true,
  },
  time: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("NewsfeedPost", NewsfeedPostSchema);
