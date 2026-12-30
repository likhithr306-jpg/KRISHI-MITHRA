import test from "node:test";
import assert from "node:assert";
import { sendChat, UNAVAILABLE } from "../src/services/mithraChat.js";

async function run(fetchImpl, extra = {}) {
  const events = [];
  await sendChat({
    url: "/ai/chat",
    token: "test-token",
    message: "hello",
    language: "English",
    history: [],
    fetchImpl,
    ...extra,
    onStart: (message) => events.push(["user+loading", message]),
    onReply: (reply) => events.push(["reply", reply]),
    onFail: (reply) => events.push(["fail", reply]),
    onDone: () => events.push(["done"]),
  });
  return events;
}

const respond = (body, ok = true) => async () => ({ ok, json: async () => body });

test("shows the user message and loading before the reply", async () => {
  const events = await run(respond({ success: true, reply: "Hello" }));
  assert.deepEqual(events, [["user+loading", "hello"], ["reply", "Hello"], ["done"]]);
});

test("provider failure and empty reply show the fallback", async () => {
  const failed = await run(respond({ success: false }, false));
  const empty = await run(respond({ success: true, reply: " " }));
  assert.deepEqual(failed[1], ["fail", UNAVAILABLE]);
  assert.deepEqual(empty[1], ["fail", UNAVAILABLE]);
});

test("sends selected language and at most 12 messages", async () => {
  let body;
  const history = Array.from({ length: 30 }, (_, index) => ({
    role: "user",
    text: `message-${index}`,
  }));
  await run(async (url, options) => {
    body = JSON.parse(options.body);
    return respond({ success: true, reply: "x" })();
  }, { language: "Tamil", history });
  assert.equal(body.language, "Tamil");
  assert.equal(body.conversation.length, 12);
});

test("times out", async () => {
  const hang = (url, { signal }) => new Promise((resolve, reject) => {
    signal.addEventListener("abort", () => reject(new Error("aborted")));
  });
  const events = await run(hang, { timeoutMs: 10 });
  assert.deepEqual(events[1], ["fail", UNAVAILABLE]);
});
