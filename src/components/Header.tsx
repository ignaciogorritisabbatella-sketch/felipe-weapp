import PepecitoCharacter from "./PepecitoCharacter";

export default function Header() {
  return (
    <header className="header">
      <div className="hero-copy">
        <span className="pixel-chip">Tutor de Felipe</span>
        <h1>PEPECITO</h1>
        <p>Ciencia, Scratch, mates y lectura con retos cortos, mundos de bloques y explicaciones claras.</p>
      </div>
      <div className="hero-scene" aria-hidden="true">
        <PepecitoCharacter />
        <div className="block-stack">
          <span className="block grass"></span>
          <span className="block dirt"></span>
          <span className="block stone"></span>
        </div>
        <div className="planet">
          <span className="orbit"></span>
          <span className="moon"></span>
        </div>
        <div className="scratch-block">cuando empiece</div>
      </div>
    </header>
  );
}
