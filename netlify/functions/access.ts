import type { Handler } from "@netlify/functions";

export const handler: Handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return json(405, { error: "Method not allowed" });
  }

  const expectedCode = process.env.ACCESS_CODE;

  if (!expectedCode) {
    return json(500, { error: "Missing ACCESS_CODE" });
  }

  try {
    const { accessCode } = JSON.parse(event.body || "{}");

    if (typeof accessCode !== "string" || accessCode !== expectedCode) {
      return json(401, { error: "Invalid access code" });
    }

    return json(200, { ok: true });
  } catch {
    return json(400, { error: "Invalid request" });
  }
};

function json(statusCode: number, body: unknown) {
  return {
    statusCode,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  };
}
