
const CenterOwner = require("../models/CenterOwner");
const bcrypt = require("bcryptjs");
const cloudinary = require('../config/cloudinary')
const nodemailer = require("nodemailer");
const crypto = require("crypto");
const sendEmail = require("../middleware/sendMail");

// Email transporter configuration
const transporter = nodemailer.createTransport({
  service: "gmail", // Use your email provider
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // App-specific password for Gmail
  },
});

// @desc    Register new center owner
// @route   POST /CenterOwnerRegistration
const registerCenterOwner = async (req, res) => {
  try {
    const image = req.file;
    // console.log(image)
    const { ownerName, email, mobileNumber, password, centerName, address, pincode, services } = req.body;

    // Check if owner already exists
    let owner = await CenterOwner.findOne({ email });
    if (owner) {
      return res.status(400).json({ message: "Owner already registered" });
    }

    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Generate email verification token
    const verificationToken = crypto.randomBytes(20).toString("hex");

    // Upload image to Cloudinary
    let imageUrl = "";
    if (image) {
      const result = await new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream((error, result) => {
          if (error) {
            return reject(error);
          }
          resolve(result);
        }).end(req.file.buffer);
      });
      imageUrl = result.secure_url;
    }

    // Create new center owner
    owner = new CenterOwner({
      ownerName,
      email,
      password: hashedPassword,
      centerName,
      address,
      mobileNumber,
      pincode,
      services,
      image: imageUrl,
      verificationToken,
      isVerified: false, // Initially not verified
    });

    await owner.save();

    // Send verification email
    const verificationLink = `http://localhost:5000/verify-email?token=${verificationToken}`;
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Verify Your Email For the Food Center",
      html: `
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Email Template</title>
    <style>
        body {
            font-family: 'Arial', sans-serif;
            line-height: 1.6;
            color: #333;
            background-color: #f8f9fa;
            padding: 20px;
            margin: 0;
        }

        .email-container {
            max-width: 600px;
            margin: 0 auto;
            background: #ffffff;
            border-radius: 12px;
            padding: 30px;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        }

        .header {
            text-align: center;
            margin-bottom: 30px;
        }

        .logo {
            width: 100px;
            height: 100px;
            margin: 0 auto 20px;
        }

        h1 {
            color: #343a40;
            font-size: 28px;
            margin: 0;
        }

        .content p {
            font-size: 16px;
            margin-bottom: 15px;
            color: #495057;
        }

        .verification-button {
            text-align: center;
            margin: 30px 0;
        }

        .button {
            display: inline-block;
            background: #007bff;
            color: #ffffff;
            padding: 14px 30px;
            text-decoration: none;
            font-size: 16px;
            font-weight: bold;
            border-radius: 6px;
            transition: background-color 0.3s ease;
        }

        .button:hover {
            background: #0056b3;
        }

        .footer {
            margin-top: 30px;
            text-align: center;
            font-size: 14px;
            color: #868e96;
            line-height: 1.4;
        }

        .footer p {
            margin: 5px 0;
        }

        .footer a {
            color: #007bff;
            text-decoration: none;
        }

        .footer a:hover {
            text-decoration: underline;
        }

        .verification-link {
            word-break: break-word;
            color: #868e96;
            font-size: 14px;
            margin-top: 10px;
        }
    </style>
</head>
<body>
    <div class="email-container">
        <div class="header">
            <div class="logo">
               <img src="https://res.cloudinary.com/dndqpr3wv/image/upload/v1736595037/gk88fcoqol5tahx8cius.png" alt="Logo" style="width: 100px; height: 100px; border-radius: 50%;">
            </div>
            <h1>Welcome to Our Service!</h1>
        </div>
        
        <div class="content">
            <p>Hi ${ownerName},</p>
            <p>Thank you for signing up! To start using our service, please verify your email address by clicking the button below:</p>
        </div>
        
        <div class="verification-button">
            <a href="${verificationLink}" class="button">Verify Email Address</a>
        </div>
        
        <div class="footer">
            <p>If you didn't create an account, you can safely ignore this email.</p>
            <p>If you're having trouble clicking the button, copy and paste this link into your browser:</p>
            <p class="verification-link">${verificationLink}</p>
            <p>Need help? <a href="mailto:support@yourdomain.com">Contact Support</a></p>
        </div>
    </div>
</body>
`,
    });


    res.status(201).json({ message: "Registration successful. Please verify your email." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error: " + err.message });
  }
};

// @desc    Login Center Owner
// @route   POST /login
const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Check if the owner exists
    const owner = await CenterOwner.findOne({ email });

    if (!owner) {
      return res.status(404).json({ message: "Email not found" });
    }

    // Check if the email is verified
    if (!owner.isVerified) {
      return res.status(403).json({ message: "Email not verified. Please verify your email first." });
    }

    const match = await bcrypt.compare(password, owner.password);

    if (match) {
      return res.status(200).json({ message: "Login successful", centerID: owner.centerID });
    } else {
      return res.status(401).json({ message: "Password not matched" });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};

// @desc    Verify email for center owner
// @route   GET /verify-email
const verifyEmail = async (req, res) => {
  try {
    const { token } = req.query;

    // Find the owner by verification token
    const owner = await CenterOwner.findOne({ verificationToken: token });

    if (!owner) {
      return res.status(400).json({ message: "Invalid or expired token." });
    }

    // Update verification status
    owner.isVerified = true;
    owner.verificationToken = undefined; // Clear the token
    await owner.save();

    // res.status(200).json({ message: "Email verified successfully. You can now log in." });
    res.redirect('http://localhost:3000/verifyEmail')
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error: " + err.message });
  }
};


// @desc    Forgot Password - Sends the password to the email
// @route   POST /forgotpassword
const forgotPassword = async (req, res) => {
  const { email , mobileNumber } = req.body;
  // console.log(email)
  // console.log(mobileNumber)

  try {
    const owner = await CenterOwner.findOne({ email  , mobileNumber});
    // console.log(owner)
    if (!owner) {
      return res.status(404).json({ message: 'No user found with this email' });
    }

    // Generate a reset token
    const resetToken = crypto.randomBytes(32).toString('hex');
    const hashedToken = await bcrypt.hash(resetToken, 10);

    // Store the hashed token and expiration time
    owner.resetPasswordToken = hashedToken;
    owner.resetPasswordExpires = Date.now() + 3600000; // 1 hour
    await owner.save();

    // Construct the reset URL
    const resetURL = `http://localhost:3000/reset-password/${resetToken}`;

    // Send the email
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: owner.email,
      subject: 'Password Reset Request',
      text: `Please reset your password using this link: ${resetURL}`,
    });

    res.status(200).json({ message: 'Password reset link sent to your email.' });
    // res.redirect('http://localhost:3000/resetPassword')
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};


const resetPassword = async (req, res) => {
  const { token, newPassword } = req.body;

  try {
    // Find the owner with the matching token and check expiration
    const owner = await CenterOwner.findOne({
      resetPasswordExpires: { $gt: Date.now() } // Check if token is still valid
    });

    if (!owner || !(await bcrypt.compare(token, owner.resetPasswordToken))) {
      return res.status(400).json({ message: 'Invalid or expired token.' });
    }

    // Hash the new password and update it
    owner.password = await bcrypt.hash(newPassword, 10);

    // Clear the reset token and expiration
    owner.resetPasswordToken = undefined;
    owner.resetPasswordExpires = undefined;

    await owner.save();

    res.status(200).json({ message: 'Password reset successfully.' });
    // res.redirect('http://localhost:3000/login')
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};


// @desc    Get center owner details
// @route   GET /centerOwner/:centerID
const getCenterOwnerDetails = async (req, res) => {
  try {
    const { centerID } = req.params;

    // Find the center owner by email
    const owner = await CenterOwner.findOne({ centerID });

    // If the owner is not found, return an error
    if (!owner) {
      return res.status(404).json({ message: "Center owner not found" });
    }

    // Return the center owner details
    res.status(200).json({ owner });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error: " + err.message });
  }
};


// @desc    Get all center owners
// @route   GET /centerOwners
const getAllCenterOwners = async (req, res) => {
  try {
    // Fetch all center owners from the database
    const owners = await CenterOwner.find();

    // If no owners are found, return a message
    if (owners.length === 0) {
      return res.status(404).json({ message: "No center owners found" });
    }

    // Return the list of center owners
    res.status(200).json({ owners });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error: " + err.message });
  }
};


// @desc    delete center owners
// @route   delete /centerOwner
const deleteFoodCenter = async (req, res) => {
  try {
    const { centerID } = req.params;

    // Find and delete the center owner by ID
    const owner = await CenterOwner.findOneAndDelete({ centerID });

    if (!owner) {
      return res.status(404).json({ message: "Food center not found" });
    }

    res.status(200).json({ message: "Food center deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error: " + err.message });
  }
};


// @desc    Update center owner details
// @route   Patch /CenterOwnerUpdate
const updateCenterOwner = async (req, res) => {
  try {

    const { centerID } = req.params;
    const { ownerName, email, mobileNumber, password, centerName, address, pincode, services } = req.body;
    const image = req.file; // Optional image upload
    // const ownerId = req.params.id; // The center owner ID to update

    // Find the owner in the database
    let owner = await CenterOwner.findOne({ centerID });
    if (!owner) {
      return res.status(404).json({ message: "Center owner not found" });
    }

    // Update owner's details
    owner.ownerName = ownerName || owner.ownerName;
    owner.email = email || owner.email;
    owner.mobileNumber = mobileNumber || owner.mobileNumber;
    owner.centerName = centerName || owner.centerName;
    owner.address = address || owner.address;
    owner.pincode = pincode || owner.pincode;
    owner.services = services || owner.services;

    // If password is provided, hash it and update
    if (password) {
      const salt = await bcrypt.genSalt(10);
      owner.password = await bcrypt.hash(password, salt);
    }

    // If a new image is uploaded, upload it to Cloudinary
    if (image) {
      const result = await new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream((error, result) => {
          if (error) {
            return reject(error);
          }
          resolve(result);
        }).end(req.file.buffer);
      });

      // Update image URL
      owner.image = result.secure_url;
    }

    // Save the updated owner information to the database
    await owner.save();

    // Return success message with updated owner details
    res.status(200).json({ message: "Center owner details updated successfully", owner });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error: " + err.message });
  }
};


module.exports = { registerCenterOwner, resetPassword , forgotPassword, verifyEmail, getCenterOwnerDetails, getAllCenterOwners, deleteFoodCenter, login, updateCenterOwner }