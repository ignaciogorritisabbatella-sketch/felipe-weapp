type Props = {
  size?: "hero" | "small";
};

export default function PepecitoCharacter({ size = "hero" }: Props) {
  return (
    <div className={`pepecito-character ${size}`} aria-label="PEPECITO, tutor sonriente">
      <span className="pow-burst"></span>
      <span className="pepecito-body">
        <span className="pepecito-eye left"></span>
        <span className="pepecito-eye right"></span>
        <span className="pepecito-smile"></span>
        <span className="pepecito-cheek left"></span>
        <span className="pepecito-cheek right"></span>
      </span>
      <span className="pepecito-hand left"></span>
      <span className="pepecito-hand right"></span>
      <span className="pepecito-foot left"></span>
      <span className="pepecito-foot right"></span>
    </div>
  );
}
