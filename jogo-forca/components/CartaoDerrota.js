"use client";
import estilos from "@/styles/Forca.module.css";

export default function CartaoDerrota({ palavra, onReiniciar }) {
  return (
    <div className={estilos.sobreposicao} role="dialog" aria-modal="true">
      <div className={estilos.cartaoCentral}>
        <div className={estilos.rostoX} aria-hidden="true">
        <svg width="120" height="120" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="38" fill="none" stroke="#222" strokeWidth="5" />
          <line x1="44" y1="48" x2="56" y2="60" stroke="#222" strokeWidth="4" />
          <line x1="56" y1="48" x2="44" y2="60" stroke="#222" strokeWidth="4" />
          <line x1="76" y1="48" x2="64" y2="60" stroke="#222" strokeWidth="4" />
          <line x1="64" y1="48" x2="76" y2="60" stroke="#222" strokeWidth="4" />
          <line x1="45" y1="80" x2="75" y2="80" stroke="#222" strokeWidth="4" />
        </svg>

        </div>
        <h2>Fim de jogo</h2>
        <p>A palavra era: <strong>{palavra}</strong></p>
        <button className={estilos.botaoPrincipal} onClick={onReiniciar}>Jogar novamente</button>
      </div>
    </div>
  );
}
