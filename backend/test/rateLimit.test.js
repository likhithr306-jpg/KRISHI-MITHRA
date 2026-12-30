const test = require("node:test");
const assert = require("node:assert/strict");
const createRateLimiter = require("../middleware/rateLimit");

function makeResponse() {
  return {
    statusCode: 200,
    headers: {},
    set(name, value) {
      this.headers[name] = value;
      return this;
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
  };
}

test("auth rate limiting does not trust a caller-supplied forwarded IP", () => {
  const limiter = createRateLimiter({ windowMs: 60_000, limit: 1 });
  let nextCalls = 0;
  const makeRequest = (forwardedFor) => ({
    ip: "203.0.113.10",
    get: (name) => name === "X-Forwarded-For" ? forwardedFor : undefined,
  });

  const firstResponse = makeResponse();
  limiter(makeRequest("198.51.100.1"), firstResponse, () => { nextCalls += 1; });
  const secondResponse = makeResponse();
  limiter(makeRequest("198.51.100.2"), secondResponse, () => { nextCalls += 1; });

  assert.equal(nextCalls, 1);
  assert.equal(secondResponse.statusCode, 429);
  assert.equal(secondResponse.headers["Retry-After"], "60");
});
