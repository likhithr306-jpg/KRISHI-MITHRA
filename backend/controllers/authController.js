const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

// Register
exports.register = async (req, res) => {
  try {
    const {
      name,
      phone,
      email,
      password,
      state,
      district,
      taluk,
      village,
      soilType,
      landSize,
      activeCrop,
      lat,
      lon
    } = req.body;

    if (typeof name !== "string" || name.trim().length < 2) {
      return res.status(400).json({ success: false, message: "A valid name is required" });
    }
    if (typeof phone !== "string" || !/^\d{10}$/.test(phone.trim())) {
      return res.status(400).json({ success: false, message: "A 10-digit phone number is required" });
    }
    if (typeof password !== "string" || password.length < 8) {
      return res.status(400).json({ success: false, message: "Password must be at least 8 characters" });
    }
    if (email && (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))) {
      return res.status(400).json({ success: false, message: "A valid email address is required" });
    }

    const checkQuery = [{ phone }];
    if (email && email.trim() !== "") {
      checkQuery.push({ email: email.trim().toLowerCase() });
    }

    const existingUser = await User.findOne({ $or: checkQuery });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Phone number or email already registered",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const userData = {
      name,
      phone: phone.trim(),
      password: hashedPassword,
      state: state || "Karnataka",
      district,
      taluk,
      village,
      soilType,
      landSize,
      lat,
      lon,
      activeCrop: typeof activeCrop === "string" ? activeCrop.trim().slice(0, 80) : "",
      currentStage: "Setup",
      completedTasks: {},
    };

    if (email && email.trim() !== "") {
      userData.email = email.trim().toLowerCase();
    }

    const user = await User.create(userData);
    res.status(201).json({
      success: true,
      message: "Registration successful",
      user: {
        _id: user._id,
        name: user.name,
        phone: user.phone,
        email: user.email,
        district: user.district,
        taluk: user.taluk,
        village: user.village,
        soilType: user.soilType,
        landSize: user.landSize,
        lat: user.lat,
        lon: user.lon,
        activeCrop: user.activeCrop,
        currentStage: user.currentStage,
        completedTasks: user.completedTasks,
      },
    });
  } catch (err) {
    console.error("Registration failed:", err.message);
    res.status(500).json({
      success: false,
      message: "Unable to register account",
    });
  }
};

// Login
exports.login = async (req, res) => {
  try {
    const identifier = req.body.identifier || req.body.phone;
    const { password } = req.body;
    const cleanIdentifier = typeof identifier === "string" ? identifier.trim() : "";

    if (!cleanIdentifier || typeof password !== "string") {
      return res.status(400).json({
        success: false,
        message: "Phone or email and password are required",
      });
    }
    if (!process.env.JWT_SECRET) {
      return res.status(503).json({
        success: false,
        message: "Authentication is not configured on this server",
      });
    }

    const user = await User.findOne({
      $or: [
        { phone: cleanIdentifier },
        { email: cleanIdentifier.toLowerCase() }
      ]
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User not found. Please register first.",
      });
    }

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.status(400).json({
        success: false,
        message: "Incorrect password",
      });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    const safeUser = await User.findById(user._id).select("-password -otp -otpExpires");
    res.json({
      success: true,
      token,
      user: safeUser,
    });
  } catch (err) {
    console.error("Login failed:", err.message);
    res.status(500).json({
      success: false,
      message: "Unable to sign in",
    });
  }
};

// Send OTP via Console (Simulated SMS/Email)
exports.sendOTP = async (req, res) => {
  try {
    const { identifier } = req.body;
    const cleanIdentifier = typeof identifier === "string" ? identifier.trim() : "";
    if (!cleanIdentifier) {
      return res.status(400).json({ success: false, message: "Phone or email is required" });
    }
    if (process.env.NODE_ENV === "production") {
      return res.status(503).json({
        success: false,
        message: "SMS or email OTP delivery is not configured",
      });
    }

    const user = await User.findOne({
      $or: [
        { phone: cleanIdentifier },
        { email: cleanIdentifier.toLowerCase() }
      ]
    });

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const otp = crypto.randomInt(100000, 1000000).toString();
    user.otp = otp;
    user.otpExpires = Date.now() + 600000;
    await user.save();

    if (process.env.NODE_ENV !== "production") {
      console.log(`[AUTH] Development OTP for ${cleanIdentifier}: ${otp}`);
    }

    res.json({
      success: true,
      message: "Development OTP generated. An OTP delivery provider is required for production."
    });
  } catch (err) {
    console.error("OTP generation failed:", err.message);
    res.status(500).json({ success: false, message: "Unable to generate OTP" });
  }
};

// Verify OTP only (for multi-step reset)
exports.verifyOTP = async (req, res) => {
  try {
    const { identifier, otp } = req.body;
    const cleanIdentifier = typeof identifier === "string" ? identifier.trim() : "";
    if (!cleanIdentifier || typeof otp !== "string" || !/^\d{6}$/.test(otp)) {
      return res.status(400).json({ success: false, message: "Valid identifier and 6-digit OTP are required" });
    }

    const user = await User.findOne({
      $or: [
        { phone: cleanIdentifier },
        { email: cleanIdentifier.toLowerCase() }
      ],
      otp,
      otpExpires: { $gt: Date.now() }
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired OTP",
      });
    }

    res.json({ success: true, message: "OTP verified. You can now set a new password." });
  } catch (err) {
    console.error("OTP verification failed:", err.message);
    res.status(500).json({ success: false, message: "Unable to verify OTP" });
  }
};

// Verify OTP & Reset Password
exports.resetPassword = async (req, res) => {
  try {
    const { identifier, otp, newPassword } = req.body;
    const cleanIdentifier = typeof identifier === "string" ? identifier.trim() : "";
    if (!cleanIdentifier
      || typeof otp !== "string"
      || !/^\d{6}$/.test(otp)
      || typeof newPassword !== "string"
      || newPassword.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Valid identifier, 6-digit OTP, and a password of at least 8 characters are required",
      });
    }

    const user = await User.findOne({
      $or: [
        { phone: cleanIdentifier },
        { email: cleanIdentifier.toLowerCase() }
      ],
      otp,
      otpExpires: { $gt: Date.now() }
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired OTP",
      });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    user.otp = undefined;
    user.otpExpires = undefined;
    await user.save();

    res.json({
      success: true,
      message: "Password reset successful. Please login.",
    });
  } catch (err) {
    console.error("Password reset failed:", err.message);
    res.status(500).json({
      success: false,
      message: "Unable to reset password",
    });
  }
};
