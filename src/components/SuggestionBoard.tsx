type Props = {
  onSelect: (text: string) => void;
  disabled?: boolean;
};

const suggestions = [
  "Construir un volcán en Scratch",
  "Crear una base lunar con bloques",
  "Inventar una historia científica",
  "Preparar un examen con preguntas",
  "Hacer un reto de cálculo mental",
  "Diseñar una misión para reciclar"
];

export default function SuggestionBoard({ onSelect, disabled }: Props) {
  return (
    <section className="suggestion-board" aria-labelledby="suggestions-title">
      <div className="section-heading compact">
        <span className="pixel-chip">Ideas extra</span>
        <h2 id="suggestions-title">Misiones rápidas</h2>
      </div>
      <div className="mission-list">
        {suggestions.map((suggestion) => (
          <button key={suggestion} onClick={() => onSelect(suggestion)} disabled={disabled}>
            {suggestion}
          </button>
        ))}
      </div>
    </section>
  );
}
