import type { ChatResponse } from "./types";

export async function sendMessage(
  message: string,
  conversationId: string | null
): Promise<ChatResponse> {
  const res = await fetch("/.netlify/functions/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ message, conversationId })
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || "Error al enviar el mensaje");
  }

  return data;
}