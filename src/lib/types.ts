export type Message = {
  id: string;
  role: "user" | "assistant";
  text: string;
};

export type ChatResponse = {
  text: string;
  conversationId: string | null;
};