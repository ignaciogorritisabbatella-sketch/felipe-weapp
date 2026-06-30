import type { Message } from "../lib/types";
import PepecitoCharacter from "./PepecitoCharacter";

type Props = {
  message: Message;
};

export default function MessageBubble({ message }: Props) {
  return (
    <div className={`bubble ${message.role}`}>
      <strong>
        {message.role === "assistant" && <PepecitoCharacter size="small" />}
        {message.role === "user" ? "Tú" : "PEPECITO"}:
      </strong>
      <span>{message.text}</span>
    </div>
  );
}
