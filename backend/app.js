// app.js
const express = require("express");
const dotenv = require("dotenv");
const bodyParser = require("body-parser");
const connectDB = require("./config/db");
const foodCenterRoutes = require("./routes/foodCenterRoutes");
const centerOwnerRoutes = require("./routes/centerOwnerRoutes");
const newsfeedRoutes = require("./routes/newsfeedRoutes");
const adminRoutes = require("./routes/authRoutes");
const donationRoutes = require("./routes/donationRoutes");
const cors = require("cors");

// Initialize the Express app
const app = express();

// Use CORS middleware
app.use(cors());

// Handle all preflight requests
app.options('*', cors()); 

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

// Body parser middleware
app.use(bodyParser.json());

// Routes
app.use("/", foodCenterRoutes);
app.use("/", centerOwnerRoutes);
app.use("/", newsfeedRoutes);
app.use("/", donationRoutes);
app.use("/admin", adminRoutes);

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
