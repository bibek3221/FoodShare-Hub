
// routes/newsfeedRoutes.js
const express = require("express");
const router = express.Router();
const uploader = require("../middleware/Uploader")
const { createNewsfeedPost, getNewsfeedPosts , getNewsfeedPostsByCenterId, deleteNewsfeedPost , updateNewsfeedPost} = require("../controllers/newsfeedController");

// Route to create a newsfeed post
router.post("/newsfeed",uploader.array('picture', 10), createNewsfeedPost);

// Route to get all newsfeed posts with pagination
router.get("/newsfeed", getNewsfeedPosts);

// DELETE newsfeed post by ID
router.delete("/newsfeed/:id", deleteNewsfeedPost);

//get newsfeed post by CenterId
router.get("/newsfeed/:centerId", getNewsfeedPostsByCenterId);

// PUT to update a newsfeed post by ID
router.put("/newsfeed/:id", updateNewsfeedPost);

module.exports = router;
