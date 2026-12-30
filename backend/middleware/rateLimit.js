function createRateLimiter({ windowMs = 60_000, limit = 10, keyPrefix = "rate" } = {}) {
  const hits = new Map();
  let requestsSinceCleanup = 0;

  return (req, res, next) => {
    const now = Date.now();
    const address = req.ip || "unknown";
    const key = `${keyPrefix}:${address}`;

    requestsSinceCleanup += 1;
    if (requestsSinceCleanup >= 100) {
      for (const [clientKey, timestamps] of hits) {
        const activeTimestamps = timestamps.filter((time) => now - time < windowMs);
        if (activeTimestamps.length) hits.set(clientKey, activeTimestamps);
        else hits.delete(clientKey);
      }
      requestsSinceCleanup = 0;
    }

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
