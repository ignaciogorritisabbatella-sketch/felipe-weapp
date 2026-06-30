import { useState } from "react";
import Header from "./components/Header";
import QuickActions from "./components/QuickActions";
import TopicBoard from "./components/TopicBoard";
import IdeaBoard from "./components/IdeaBoard";
import ChatWindow from "./components/ChatWindow";
import Composer from "./components/Composer";
import AccessGate from "./components/AccessGate";
import { sendMessage } from "./lib/api";
import type { Topic } from "./data/topics";
import type { Message } from "./lib/types";

type View = "home" | "ideas" | "chat";

export default function App() {
  const [accessCode, setAccessCode] = useState(() => sessionStorage.getItem("pepecito-access-code") || "");
  const [view, setView] = useState<View>("home");
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: crypto.randomUUID(),
      role: "assistant",
      text: "Hola Felipe. Puedo ayudarte con ciencias y Scratch. ¿Qué quieres aprender hoy?"
    }
  ]);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function unlock(code: string) {
    sessionStorage.setItem("pepecito-access-code", code);
    setAccessCode(code);
  }

  function resetChat() {
    setConversationId(null);
    setMessages([
      {
        id: crypto.randomUUID(),
        role: "assistant",
        text: "Empezamos de nuevo. Dime qué quieres aprender y te ayudo paso a paso."
      }
    ]);
  }

  function chooseTopic(topic: Topic) {
    setSelectedTopic(topic);
    setView("ideas");
  }

  function openFreeChat() {
    setView("chat");
  }

  function backToTopics() {
    setSelectedTopic(null);
    setView("home");
  }

  function backToIdeas() {
    setView(selectedTopic ? "ideas" : "home");
  }

  async function startIdea(text: string) {
    setView("chat");
    await handleSend(text);
  }

  async function handleSend(text: string) {
    const userMessage: Message = { id: crypto.randomUUID(), role: "user", text };
    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const res = await sendMessage(text, conversationId, accessCode);
      setConversationId(res.conversationId);
      setMessages((prev) => [
        ...prev,
        { id: crypto.randomUUID(), role: "assistant", text: res.text || "No pude responder ahora mismo." }
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          text: "Ahora mismo no pude responder. Inténtalo otra vez."
        }
      ]);
    } finally {
      setLoading(false);
    }
  }

  if (!accessCode) {
    return (
      <div className="app-shell">
        <AccessGate onUnlock={unlock} />
      </div>
    );
  }

  return (
    <div className="app-shell">
      {view === "home" && (
        <main className="home-screen">
          <Header />
          <TopicBoard onSelect={chooseTopic} disabled={loading} />
        </main>
      )}

      {view === "ideas" && selectedTopic && (
        <IdeaBoard
          topic={selectedTopic}
          onBack={backToTopics}
          onFreeWork={openFreeChat}
          onIdea={startIdea}
          disabled={loading}
        />
      )}

      {view === "chat" && (
        <main className="chat-screen">
          <div className="chat-topbar">
            <button className="back-button" type="button" onClick={backToIdeas}>
              {selectedTopic ? "Volver a ideas" : "Volver a temas"}
            </button>
            <div className="chat-title">
              <span className="pixel-chip">Chat con agente</span>
              <h1>{selectedTopic ? selectedTopic.title : "PEPECITO"}</h1>
            </div>
            <button className="reset-button" type="button" onClick={resetChat} disabled={loading}>
              Nuevo chat
            </button>
          </div>
          <section className="chat-panel" aria-label="Chat con PEPECITO">
            <QuickActions onSelect={handleSend} disabled={loading} />
            <ChatWindow messages={messages} loading={loading} />
            <Composer onSend={handleSend} disabled={loading} />
          </section>
        </main>
      )}
    </div>
  );
}
