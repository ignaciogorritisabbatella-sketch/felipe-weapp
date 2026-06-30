import type { Topic } from "../data/topics";
import { topics } from "../data/topics";

type Props = {
  onSelect: (topic: Topic) => void;
  disabled?: boolean;
};

export default function TopicBoard({ onSelect, disabled }: Props) {
  return (
    <section className="topic-board home-topics" aria-labelledby="topics-title">
      <div className="section-heading">
        <span className="pixel-chip">Elige mundo</span>
        <h2 id="topics-title">Temas para empezar</h2>
      </div>
      <div className="topic-grid">
        {topics.map((topic) => (
          <button
            className={`topic-tile ${topic.accent}`}
            key={topic.id}
            onClick={() => onSelect(topic)}
            disabled={disabled}
          >
            <span className="topic-symbol">{topic.symbol}</span>
            <span>{topic.title}</span>
            <small>{topic.intro}</small>
          </button>
        ))}
      </div>
    </section>
  );
}
