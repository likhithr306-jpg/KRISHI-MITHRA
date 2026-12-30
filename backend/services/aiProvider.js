async function generateReply({ system, messages, signal, env = process.env, fetchImpl = fetch }) {
  const { AI_PROVIDER: provider, AI_API_KEY: key, AI_MODEL: model } = env;
  if (!["anthropic", "openai"].includes(provider) || !key || !model) {
    throw Object.assign(new Error("AI provider is not configured"), { code: "AI_NOT_CONFIGURED" });
  }

  const anthropic = provider === "anthropic";
  const base = (env.AI_BASE_URL || (anthropic ? "https://api.anthropic.com/v1" : "https://api.openai.com/v1")).replace(/\/+$/, "");
  const send = () => fetchImpl(`${base}/${anthropic ? "messages" : "chat/completions"}`, {
    method: "POST",
    signal,
    headers: {
      "Content-Type": "application/json",
      ...(anthropic ? { "x-api-key": key, "anthropic-version": "2023-06-01" } : { Authorization: `Bearer ${key}` }),
    },
    body: JSON.stringify(anthropic
      ? { model, max_tokens: 1200, system, messages }
      : { model, messages: [{ role: "system", content: system }, ...messages] }),
  });

  let response = await send();
  if ([429, 503].includes(response.status)) {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    response = await send();
  }
  if (!response.ok) {
    throw new Error(`AI provider responded with HTTP ${response.status}`);
  }

  const data = await response.json();
  const reply = anthropic
    ? data.content?.filter((part) => part.type === "text").map((part) => part.text).join("\n")
    : data.choices?.[0]?.message?.content;
  if (typeof reply !== "string" || !reply.trim()) {
    throw new Error("AI provider returned an empty reply");
  }
  return { reply: reply.trim(), provider };
}

module.exports = { generateReply };
