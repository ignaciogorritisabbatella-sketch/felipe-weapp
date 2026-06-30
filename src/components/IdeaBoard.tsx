import type { Topic } from "../data/topics";
import PepecitoCharacter from "./PepecitoCharacter";

type Props = {
  topic: Topic;
  onBack: () => void;
  onFreeWork: () => void;
  onIdea: (text: string) => void;
  disabled?: boolean;
};

export default function IdeaBoard({ topic, onBack, onFreeWork, onIdea, disabled }: Props) {
  return (
    <main className="idea-screen">
      <button className="back-button" type="button" onClick={onBack}>
        Volver a temas
      </button>

      <section className={`idea-hero ${topic.accent}`}>
        <div className="idea-mascot">
          <PepecitoCharacter size="small" />
          <span className="topic-symbol">{topic.symbol}</span>
        </div>
        <div>
          <span className="pixel-chip">Mundo elegido</span>
          <h1>{topic.title}</h1>
          <p>{topic.intro}</p>
        </div>
      </section>

      <section className="idea-board" aria-labelledby="ideas-title">
        <div className="section-heading">
          <span className="pixel-chip">Ideas extra</span>
          <h2 id="ideas-title">¿Qué quieres hacer?</h2>
        </div>

        <div className="idea-grid">
          <button className="idea-card free-work" type="button" onClick={onFreeWork} disabled={disabled}>
            <strong>Quiero trabajar libre</strong>
            <span>Ir directamente al chat y escribir mi propia pregunta.</span>
          </button>

          {topic.ideas.map((idea) => (
            <button
              className="idea-card"
              key={idea}
              type="button"
              onClick={() => onIdea(`Quiero trabajar ${topic.title}. ${idea}. Guíame paso a paso.`)}
              disabled={disabled}
            >
              <strong>{idea}</strong>
              <span>Empezar con PEPECITO</span>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
