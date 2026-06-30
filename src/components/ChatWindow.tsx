import { useEffect, useRef } from "react";
import type { Message } from "../lib/types";
import MessageBubble from "./MessageBubble";

type Props = {
  messages: Message[];
  loading: boolean;
};

export default function ChatWindow({ messages, loading }: Props) {
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading]);

  return (
    <main className="chat-window">
      {messages.map((msg) => (
        <MessageBubble key={msg.id} message={msg} />
      ))}
      {loading && (
        <div className="thinking" role="status" aria-live="polite">
          <span></span>
          <span></span>
          <span></span>
          Pensando
        </div>
      )}
      <div ref={endRef} />
    </main>
  );
}
