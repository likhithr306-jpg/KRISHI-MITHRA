function createRateLimiter({ windowMs = 60_000, limit = 10, keyPrefix = "rate" } = {}) {
  const hits = new Map();

  return (req, res, next) => {
    const now = Date.now();
    const forwarded = req.get("X-Forwarded-For");
    const address = forwarded ? forwarded.split(",")[0].trim() : req.ip || "unknown";
    const key = `${keyPrefix}:${address}`;
    const windowHits = (hits.get(key) || []).filter((time) => now - time < windowMs);

    if (windowHits.length >= limit) {
      res.set("Retry-After", String(Math.ceil(windowMs / 1000)));
      return res.status(429).json({
        success: false,
        message: "Too many requests. Please try again later.",
      });
    }

    windowHits.push(now);
    hits.set(key, windowHits);
    next();
  };
}

module.exports = createRateLimiter;
