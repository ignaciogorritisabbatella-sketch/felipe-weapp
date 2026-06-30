import { useState } from "react";
import PepecitoCharacter from "./PepecitoCharacter";
import { verifyAccessCode } from "../lib/api";

type Props = {
  onUnlock: (accessCode: string) => void;
};

export default function AccessGate({ onUnlock }: Props) {
  const [accessCode, setAccessCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const code = accessCode.trim();
    if (!code) {
      setError("Escribe la clave para entrar.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await verifyAccessCode(code);
      onUnlock(code);
    } catch {
      setError("Clave incorrecta. Inténtalo otra vez.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="access-screen">
      <section className="access-panel" aria-labelledby="access-title">
        <div className="access-character" aria-hidden="true">
          <PepecitoCharacter size="small" />
        </div>
        <span className="pixel-chip">Acceso privado</span>
        <h1 id="access-title">PEPECITO</h1>
        <p>Escribe la clave para entrar al tutor de Felipe.</p>

        <form className="access-form" onSubmit={submit}>
          <input
            value={accessCode}
            onChange={(e) => setAccessCode(e.target.value)}
            placeholder="Clave de acceso"
            type="password"
            autoComplete="current-password"
            disabled={loading}
          />
          <button type="submit" disabled={loading}>
            {loading ? "Comprobando" : "Entrar"}
          </button>
        </form>

        {error && (
          <p className="access-error" role="alert">
            {error}
          </p>
        )}
      </section>
    </main>
  );
}
