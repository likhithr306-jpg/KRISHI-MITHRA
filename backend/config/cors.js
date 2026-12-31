const configuredOrigins = (process.env.ALLOWED_ORIGINS || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);
const defaultDevOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
];
const defaultProductionOrigins = [
  "https://krishi-mithra-seven.vercel.app",
];
const allowedOrigins = new Set([
  ...defaultProductionOrigins,
  ...(process.env.NODE_ENV === "production" ? [] : defaultDevOrigins),
  ...configuredOrigins,
]);

module.exports = {
  origin(origin, callback) {
    if (!origin || allowedOrigins.has(origin)) {
      callback(null, true);
      return;
    }
    callback(new Error("Origin is not allowed by CORS"));
  },
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
};
