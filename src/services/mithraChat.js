export const UNAVAILABLE = "Mithra is temporarily unavailable. Please try again shortly.";

export function toConversation(messages) {
  return messages
    .filter((message) => !message.error)
    .slice(-12)
    .map((message) => ({ role: message.role, content: message.text }));
}

export async function askMithra({ url, token, message, language, history, fetchImpl = fetch, timeoutMs = 16000 }) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetchImpl(url, {
      method: "POST",
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        message,
        language,
        conversation: toConversation(history),
      }),
    });
    const data = await response.json();
    if (!response.ok || data?.success !== true || typeof data.reply !== "string" || !data.reply.trim()) {
      throw new Error(data?.code || "INVALID_RESPONSE");
    }
    return data.reply.trim();
  } finally {
    clearTimeout(timer);
  }
}

export async function sendChat({ onStart, onReply, onFail, onDone, ...request }) {
  onStart(request.message);
  try {
    onReply(await askMithra(request));
  } catch {
    onFail(UNAVAILABLE);
  } finally {
    onDone();
  }
}
