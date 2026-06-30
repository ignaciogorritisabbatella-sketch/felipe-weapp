import type { Message } from "../lib/types";

type Props = {
  message: Message;
};

export default function MessageBubble({ message }: Props) {
  return (
    <div className={`message-row ${message.role}`}>
      <div className={`bubble ${message.role}`}>
        <strong>{message.role === "user" ? "Tú" : "PEPECITO"}:</strong>
        <span>{message.text}</span>
      </div>
    </div>
  );
}
