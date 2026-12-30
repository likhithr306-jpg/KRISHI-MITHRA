const jwt = require("jsonwebtoken");
const User = require("../models/User");

const requireAuth = async (req, res, next) => {
  try {
    if (!process.env.JWT_SECRET) {
      return res.status(503).json({
        success: false,
        message: "Authentication is not configured on this server",
      });
    }

    const authorization = req.get("Authorization") || "";
    const [scheme, token] = authorization.split(" ");

    if (scheme !== "Bearer" || !token) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const payload = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ["HS256"] });
    const user = await User.findById(payload.id).select("-password -otp -otpExpires");
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "The authenticated user no longer exists",
      });
    }

    req.user = user;
    req.userId = payload.id.toString();
    next();
  } catch (error) {
    if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired session",
      });
    }

    console.error("Authentication middleware failed:", error.message);
    return res.status(500).json({
      success: false,
      message: "Unable to verify authentication",
    });
  }
};

module.exports = requireAuth;
