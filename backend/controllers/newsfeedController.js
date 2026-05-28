// controllers/newsfeedController.js
const NewsfeedPost = require("../models/NewsfeedPost");
const cloudinary = require("../config/cloudinary");


// @desc    Create a new newsfeed post
// @route   POST /newsfeed
// @access  Public
const createNewsfeedPost = async (req, res) => {

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: "No files received" });
    }    
  
    if (!req.body.content || !req.body.ownerName  === 0) {
      return res.status(400).send("Missing required fields or no files uploaded.");
    }
  
    try {
      const uploadPromises = req.files.map((file) => {
        return new Promise((resolve, reject) => {
          cloudinary.uploader.upload_stream(
            { resource_type: "auto" },
            (error, result) => {
              if (error) {
                console.error("Cloudinary upload error:", error);
                return reject(error);
              }
              resolve(result);
            }
          ).end(file.buffer);
        });
      });
  
      const results = await Promise.all(uploadPromises);
      const newUpload = new NewsfeedPost({
        content: req.body.content,
        ownerName: req.body.ownerName,
        profile_pic: req.body.profile_pic,
        centerID: req.body.centerID,
        picture: results.map((result) => result.secure_url),
      });
      await newUpload.save();
      res.status(201).json(newUpload);
    } catch (error) {
      console.error("Error processing upload:", error);
      res.status(500).send(`Error uploading files: ${error.message}`);
    }
  };
  
// @desc    Get all newsfeed posts with pagination (15 posts per page)
// @route   GET /newsfeed
// @access  Public
const getNewsfeedPosts = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 15;
  const skip = (page - 1) * limit;

  try {
    const posts = await NewsfeedPost.find()
      .sort({ time: -1 }) // Sort by most recent
      .limit(limit)
      .skip(skip);

    const totalPosts = await NewsfeedPost.countDocuments();
    const totalPages = Math.ceil(totalPosts / limit);

    res.status(200).json({
      currentPage: page,
      totalPages,
      posts,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error: " + err.message });
  }
};

// @desc    Delete a newsfeed post
// @route   DELETE /newsfeed/:id
// @access  Admin/Owner
const deleteNewsfeedPost = async (req, res) => {
  const { id } = req.params;

  try {
    const post = await NewsfeedPost.findById(id);

    if (!post) {
      return res.status(404).json({ message: "Newsfeed post not found" });
    }

    await NewsfeedPost.findByIdAndDelete(id);

    res.status(200).json({ message: "Newsfeed post deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error: " + err.message });
  }
};

// @desc    Update a newsfeed post
// @route   PUT /newsfeed/:id
// @access  Admin/Owner
const updateNewsfeedPost = async (req, res) => {
  const { id } = req.params;
  const { title, picture, content, ownerName, time } = req.body;

  try {
    const post = await NewsfeedPost.findById(id);

    if (!post) {
      return res.status(404).json({ message: "Newsfeed post not found" });
    }

    // Update the post fields
    post.title = title || post.title;
    post.picture = picture || post.picture;
    post.content = content || post.content;
    post.ownerName = ownerName || post.ownerName;
    post.time = time || post.time;

    await post.save();

    res.status(200).json({ message: "Newsfeed post updated successfully", post });
  } catch (err) {
    res.status(500).json({ message: "Server error: " + err.message });
  }
};


// @desc    Get all newsfeed posts by center ID
// @route   GET /newsfeed/:centerId
// @access  Public
const getNewsfeedPostsByCenterId = async (req, res) => {
  const { centerId } = req.params;
  try {
    // Ensure the query filters based on centerId
    const posts = await NewsfeedPost.find({ centerID: centerId }).select("title picture content ownerName time");

    if (posts.length === 0) {
      return res.status(404).json({ message: "No newsfeed posts found for this center." });
    }

    res.status(200).json(posts);
  } catch (err) {
    res.status(500).json({ message: "Server error: " + err.message });
  }
};

module.exports = { createNewsfeedPost, getNewsfeedPosts, getNewsfeedPostsByCenterId , deleteNewsfeedPost , updateNewsfeedPost};
