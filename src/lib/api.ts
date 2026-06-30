import type { ChatResponse } from "./types";

export async function verifyAccessCode(accessCode: string): Promise<void> {
  if (import.meta.env.DEV) {
    if (accessCode.trim()) return;
  }

  const res = await fetch("/.netlify/functions/access", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ accessCode })
  });

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(data?.error || "Clave incorrecta");
  }
}

export async function sendMessage(
  message: string,
  conversationId: string | null,
  accessCode: string
): Promise<ChatResponse> {
  const res = await fetch("/.netlify/functions/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ message, conversationId, accessCode })
  });

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(data?.error || "Error al enviar el mensaje");
  }

  return data;
}
