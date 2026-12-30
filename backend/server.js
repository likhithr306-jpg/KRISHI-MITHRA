const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const featureRoutes = require("./routes/featureRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();

const configuredOrigins = (process.env.ALLOWED_ORIGINS || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);
const defaultDevOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
];
const allowedOrigins = configuredOrigins.length > 0
  ? configuredOrigins
  : (process.env.NODE_ENV === "production" ? [] : defaultDevOrigins);

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
      return;
    }
    callback(new Error("Origin is not allowed by CORS"));
  },
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/features", featureRoutes);
app.use("/api/user", userRoutes);

app.get("/", (req, res) => {
  res.send("API Running");
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();
  } catch (err) {
    console.error("❌ Server startup aborted because MongoDB is unavailable:", err.message);
    process.exitCode = 1;
    return;
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`\n=========================================`);
    console.log(`✅ SERVER IS LIVE: http://localhost:${PORT}`);
    console.log(`🚀 API BASE: http://localhost:${PORT}/api`);
    console.log(`=========================================\n`);
  }).on("error", (err) => {
    if (err.code === "EADDRINUSE") {
      console.error(`❌ ERROR: Port ${PORT} is already in use!`);
      console.error("👉 Solution: Close other terminal windows or change PORT in .env");
    } else {
      console.error("❌ Server Error:", err.message);
    }
  });
};

startServer();