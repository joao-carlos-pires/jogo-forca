"use client";

export default function DesenhoForca({ erros = 0, tamanho = 220 }) {
  const w = tamanho;
  const h = tamanho;
  const espessura = 4;
  const cor = "#222";

  return (
    <svg
      width={w}
      height={h}
      viewBox="0 0 200 200"
      role="img"
      aria-label={`Boneco da forca com ${erros} partes desenhadas`}
    >
      
      <line x1="10" y1="190" x2="190" y2="190" stroke={cor} strokeWidth={6} />
      <line x1="40" y1="190" x2="40" y2="20" stroke={cor} strokeWidth={6} />
      <line x1="40" y1="20" x2="130" y2="20" stroke={cor} strokeWidth={6} />
      <line x1="130" y1="20" x2="130" y2="45" stroke={cor} strokeWidth={6} />

    
      {erros > 0 && (
        <circle cx="130" cy="60" r="15" fill="none" stroke={cor} strokeWidth={espessura} />
      )}
      
      {erros > 1 && (
        <line x1="130" y1="75" x2="130" y2="115" stroke={cor} strokeWidth={espessura} />
      )}
      
      {erros > 2 && (
        <line x1="130" y1="85" x2="110" y2="105" stroke={cor} strokeWidth={espessura} />
      )}
      
      {erros > 3 && (
        <line x1="130" y1="85" x2="150" y2="105" stroke={cor} strokeWidth={espessura} />
      )}
      
      {erros > 4 && (
        <line x1="130" y1="115" x2="115" y2="140" stroke={cor} strokeWidth={espessura} />
      )}
      
      {erros > 5 && (
        <line x1="130" y1="115" x2="145" y2="140" stroke={cor} strokeWidth={espessura} />
      )}
    </svg>
  );
}
