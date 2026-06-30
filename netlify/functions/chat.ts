import type { Handler } from "@netlify/functions";

export const handler: Handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return json(405, { error: "Method not allowed" });
  }

  try {
    const { message, conversationId, accessCode } = JSON.parse(event.body || "{}");

    if (!message || typeof message !== "string") {
      return json(400, { error: "Missing message" });
    }

    const expectedCode = process.env.ACCESS_CODE;

    if (!expectedCode) {
      return json(500, { error: "Missing ACCESS_CODE" });
    }

    if (typeof accessCode !== "string" || accessCode !== expectedCode) {
      return json(401, { error: "Invalid access code" });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    const apiUrl = process.env.AGENT_API_URL;

    if (!apiKey || !apiUrl) {
      return json(500, { error: "Missing OPENAI_API_KEY or AGENT_API_URL" });
    }

    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        input: message,
        conversation_id: conversationId || undefined
      })
    });

    const data = await response.json();

    if (!response.ok) {
      return json(response.status, { error: "Upstream error", details: data });
    }

    return json(200, {
      text: extractText(data),
      conversationId: data.conversation_id || data.conversation?.id || null
    });
  } catch (error: any) {
    return json(500, {
      error: "Server error",
      details: error?.message || "Unknown error"
    });
  }
};

function json(statusCode: number, body: unknown) {
  return {
    statusCode,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  };
}

function extractText(data: any): string {
  if (typeof data.output_text === "string") return data.output_text;

  const content = data.output?.flatMap((item: any) => item.content || []) || [];
  return content
    .map((item: any) => item.text || item.output_text || "")
    .filter(Boolean)
    .join("\n\n");
}
