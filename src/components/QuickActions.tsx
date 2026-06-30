type Props = {
  onSelect: (text: string) => void;
  disabled?: boolean;
};

const actions = [
  "Explícame algo difícil fácil",
  "Ayúdame paso a paso",
  "Ponme un mini reto",
  "Hazme preguntas"
];

export default function QuickActions({ onSelect, disabled }: Props) {
  return (
    <div className="quick-actions" aria-label="Acciones rápidas">
      {actions.map((action) => (
        <button key={action} onClick={() => onSelect(action)} disabled={disabled}>
          {action}
        </button>
      ))}
    </div>
  );
}
