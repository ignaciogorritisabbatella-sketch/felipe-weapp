import type { Message } from "../lib/types";
import MessageBubble from "./MessageBubble";

type Props = {
  messages: Message[];
  loading: boolean;
};

export default function ChatWindow({ messages, loading }: Props) {
  return (
    <main className="chat-window">
      {messages.map((msg) => (
        <MessageBubble key={msg.id} message={msg} />
      ))}
      {loading && <div className="thinking">Pensando...</div>}
    </main>
  );
}