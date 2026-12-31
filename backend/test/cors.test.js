const test = require("node:test");
const assert = require("node:assert/strict");

const originalNodeEnv = process.env.NODE_ENV;
const originalAllowedOrigins = process.env.ALLOWED_ORIGINS;
process.env.NODE_ENV = "production";
process.env.ALLOWED_ORIGINS = "http://localhost:5173";
const corsOptions = require("../config/cors");
if (originalNodeEnv === undefined) delete process.env.NODE_ENV;
else process.env.NODE_ENV = originalNodeEnv;
if (originalAllowedOrigins === undefined) delete process.env.ALLOWED_ORIGINS;
else process.env.ALLOWED_ORIGINS = originalAllowedOrigins;

const isAllowed = (origin) => new Promise((resolve, reject) => {
  corsOptions.origin(origin, (error, allowed) => {
    if (error) {
      reject(error);
      return;
    }
    resolve(allowed);
  });
});

test("production CORS allows the deployed Vercel app and configured origins only", async () => {
  assert.equal(await isAllowed("https://krishi-mithra-seven.vercel.app"), true);
  assert.equal(await isAllowed("http://localhost:5173"), true);
  await assert.rejects(isAllowed("https://untrusted.example"), /not allowed by CORS/);
});
