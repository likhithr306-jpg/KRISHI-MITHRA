const test = require("node:test");
const assert = require("node:assert");
const jwt = require("jsonwebtoken");
const requireAuth = require("../middleware/auth");
const { createChatHandler } = require("../services/mithra");

const env = { AI_PROVIDER: "anthropic", AI_API_KEY: "test-key", AI_MODEL: "test-model" };
const makeResponse = () => ({
  statusCode: 200,
  status(code) { this.statusCode = code; return this; },
  json(body) { this.body = body; return this; },
});
const successProvider = async () => ({
  ok: true,
  json: async () => ({ content: [{ type: "text", text: "Namaskara" }] }),
});
const user = {
  district: "Mandya",
  soilType: "Red",
  activeCrop: "Ragi",
  currentStage: "Setup",
  lat: 12.5223,
  lon: 76.8959,
};

async function run(body, options = {}) {
  const response = makeResponse();
  const handler = createChatHandler({
    env,
    findUser: async () => user,
    fetchImpl: successProvider,
    ...options,
  });
  await handler({ userId: "u1", body }, response);
  return response;
}

test("rejects missing, invalid, expired and forged tokens", () => {
  process.env.JWT_SECRET = "test-secret";
  const missing = makeResponse();
  requireAuth({ get: () => "" }, missing, () => {});
  assert.equal(missing.statusCode, 401);

  const expired = makeResponse();
  const expiredToken = jwt.sign({ id: "u1", exp: 1 }, "test-secret");
  requireAuth({ get: () => `Bearer ${expiredToken}` }, expired, () => {});
  assert.equal(expired.statusCode, 401);

  const forged = makeResponse();
  const forgedToken = jwt.sign({ id: "u1" }, "krishi_secret_key");
  requireAuth({ get: () => `Bearer ${forgedToken}` }, forged, () => {});
  assert.equal(forged.statusCode, 401);
});

test("rejects missing messages and unsupported languages", async () => {
  assert.equal((await run({})).body.code, "INVALID_MESSAGE");
  assert.equal((await run({ message: "hi", language: "French" })).body.code, "UNSUPPORTED_LANGUAGE");
});

test("reports provider failure", async () => {
  const response = await run(
    { message: "hi" },
    { fetchImpl: async (url) => url.includes("open-meteo") ? { ok: false } : { ok: false, status: 500 } },
  );
  assert.equal(response.statusCode, 502);
  assert.equal(response.body.success, false);
});

test("uses database context and ignores client identity", async () => {
  let sentBody;
  let lookedUpId;
  const response = await run(
    { message: "hello", language: "Kannada", userId: "evil", context: { district: "Fake" } },
    {
      findUser: async (id) => {
        lookedUpId = id;
        return user;
      },
      fetchImpl: async (url, options) => {
        if (url.includes("open-meteo")) return { ok: false };
        sentBody = options.body;
        return successProvider();
      },
    },
  );
  assert.equal(response.body.success, true);
  assert.equal(lookedUpId, "u1");
  assert.match(sentBody, /Mandya/);
  assert.doesNotMatch(sentBody, /Fake|evil/);
});
