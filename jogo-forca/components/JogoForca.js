"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import estilos from "@/styles/Forca.module.css";
import DesenhoForca from "./DesenhoForca";
import { PALAVRAS } from "@/utils/palavras";
import CartaoDerrota from "@/components/CartaoDerrota"; 

const MAX_ERROS = 6;

export default function JogoForca() {
  const [segredo, setSegredo] = useState("");
  const [usadas, setUsadas] = useState(new Set());
  const [erradas, setErradas] = useState(new Set());
  const [status, setStatus] = useState("jogando");
  const inputRef = useRef(null);

  const sortearPalavra = useCallback(() => {
    const w = PALAVRAS[Math.floor(Math.random() * PALAVRAS.length)].toUpperCase();
    setSegredo(w);
    setUsadas(new Set());
    setErradas(new Set());
    setStatus("jogando");
  }, []);

  useEffect(() => {
    sortearPalavra();
  }, [sortearPalavra]);

  const segredoNormalizado = useMemo(() => segredo.toUpperCase(), [segredo]);

  const palavraMascarada = useMemo(() => {
    return segredoNormalizado
      .split("")
      .map((ch) => (ch === " " ? " " : usadas.has(ch) ? ch : "_"))
      .join(" ");
  }, [segredoNormalizado, usadas]);

  const tentativasRestantes = MAX_ERROS - erradas.size;

  const tentarLetra = useCallback(
    (bruta) => {
      if (status !== "jogando" || !bruta) return;
      const letra = bruta.toUpperCase().replace(/[^A-ZÇ]/g, "");
      if (!letra || usadas.has(letra)) return;

      setUsadas((prev) => new Set(prev).add(letra));
      if (!segredoNormalizado.includes(letra)) {
        setErradas((prev) => new Set(prev).add(letra));
      }
    },
    [segredoNormalizado, status, usadas]
  );

  useEffect(() => {
    const handler = (e) => {
      if (/^[a-zA-ZçÇ]$/.test(e.key)) tentarLetra(e.key);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [tentarLetra]);

  useEffect(() => {
    if (!segredo) return;
    const revelouTudo = segredoNormalizado
      .split("")
      .every((ch) => ch === " " || usadas.has(ch));
    if (revelouTudo) setStatus("venceu");
    else if (erradas.size >= MAX_ERROS) setStatus("perdeu");
  }, [segredo, segredoNormalizado, usadas, erradas]);

  const enviarUma = (e) => {
    e.preventDefault();
    const v = inputRef.current?.value || "";
    tentarLetra(v.slice(0, 1));
    if (inputRef.current) inputRef.current.value = "";
  };

  const reiniciar = () => sortearPalavra();

  return (
    <div className={estilos.container}>
      <div className={estilos.cartao}>
        <header className={estilos.cabecalho}>
          <h1>Jogo da Forca</h1>
          <p className={estilos.subtitulo}>
            Adivinhe a palavra antes que o boneco seja completo!
          </p>
        </header>

        <div className={estilos.etapa}>
          <DesenhoForca erros={erradas.size} />
          <div className={estilos.painelInfo}>
            <div>
              <div className={estilos.rotulo}>Tentativas restantes</div>
              <div className={estilos.etiqueta}>{tentativasRestantes}</div>
            </div>
            <div>
              <div className={estilos.rotulo}>Palavra</div>
              <div className={estilos.palavra}>{palavraMascarada}</div>
            </div>
          </div>
        </div>

        <form onSubmit={enviarUma} className={estilos.linhaEntrada}>
          <input
            ref={inputRef}
            className={estilos.campo}
            type="text"
            maxLength={1}
            placeholder="Digite uma letra"
            disabled={status !== "jogando"}
            aria-label="Digite uma letra"
          />
          <button
            className={estilos.botaoPrincipal}
            type="submit"
            disabled={status !== "jogando"}
          >
            Tentar
          </button>
          <button
            className={estilos.botaoSecundario}
            type="button"
            onClick={reiniciar}
          >
            Reiniciar
          </button>
        </form>

        <Teclado
          onPressionar={tentarLetra}
          usadas={usadas}
          desativado={status !== "jogando"}
        />

        <div className={estilos.listaTentativas}>
          <div>
            <div className={estilos.rotulo}>Corretas</div>
            <div className={estilos.grupoChips}>
              {Array.from(usadas)
                .filter((l) => segredoNormalizado.includes(l))
                .map((l) => (
                  <span key={`c-${l}`} className={`${estilos.chip} ${estilos.verde}`}>
                    {l}
                  </span>
                ))}
              {Array.from(usadas).filter((l) => segredoNormalizado.includes(l)).length ===
                0 && <span className={estilos.inativo}>—</span>}
            </div>
          </div>
          <div>
            <div className={estilos.rotulo}>Erradas</div>
            <div className={estilos.grupoChips}>
              {Array.from(erradas).map((l) => (
                <span key={`w-${l}`} className={`${estilos.chip} ${estilos.vermelho}`}>
                  {l}
                </span>
              ))}
              {erradas.size === 0 && <span className={estilos.inativo}>—</span>}
            </div>
          </div>
        </div>

        {status !== "jogando" && (
          <div
            className={`${estilos.resultado} ${
              status === "venceu" ? estilos.vitoria : estilos.derrota
            }`}
            role="alert"
          >
            {status === "venceu" ? (
              <>
                <h2>Parabéns!</h2>
                <p>Você adivinhou: <strong>{segredo}</strong></p>
              </>
            ) : (
              <>
                <h2>Fim de jogo</h2>
                <p>A palavra era: <strong>{segredo}</strong></p>
                {/* removido o antigo <Derrota /> */}
              </>
            )}
          </div>
        )}
      </div>

      {status === "perdeu" && (
        <CartaoDerrota palavra={segredo} onReiniciar={reiniciar} />
      )}
    </div>
  );
}

function Teclado({ onPressionar, usadas, desativado }) {
  const letras = "ABCDEFGHIJKLMNOPQRSTUVWXYZÇ".split("");
  return (
    <div className={estilos.teclado}>
      {letras.map((l) => {
        const jaUsou = usadas.has(l);
        return (
          <button
            key={l}
            type="button"
            className={estilos.tecla}
            disabled={desativado || jaUsou}
            onClick={() => onPressionar(l)}
            aria-label={`Letra ${l}`}
            title={`Letra ${l}`}
          >
            {l}
          </button>
        );
      })}
    </div>
  );
}
