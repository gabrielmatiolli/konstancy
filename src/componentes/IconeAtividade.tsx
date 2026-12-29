/** Pictogramas próprios, no traço dos ícones do app (24×24, linha de 1,75). */
const TRACOS: Record<string, React.ReactNode> = {
  Caminhada: (
    <>
      <circle cx="13" cy="4.1" r="1.9" />
      <path d="M12.5 8.2 11.6 13.2l2.7 2.9.9 4.6M11.6 13.2l-.9 3.9-3 3.6M8.4 12.6l.8-2.9 3.3-1.5 2.3 2.4 2.6.8" />
    </>
  ),
  Corrida: (
    <>
      <circle cx="15.4" cy="4.2" r="1.9" />
      <path d="M13.2 7.9 10.6 13l3.4 2.4-.8 4.9M10.6 13l-1.5 3.6-4.7.2M6.8 11l2.2-2.9 4.2-.2 2.5 3 3-.8" />
    </>
  ),
  Academia: <path d="M6.5 7v10M3.5 9v6M17.5 7v10M20.5 9v6M6.5 12h11" />,
  Bike: (
    <>
      <circle cx="5.6" cy="16.4" r="3.6" />
      <circle cx="18.4" cy="16.4" r="3.6" />
      <path d="M5.6 16.4 9 9.2h6.4l3 7.2M9 9.2l3.4 7.2 3-7.2M12.4 16.4H5.6M7.4 7h3M15.4 9.2 14.6 6h2.6" />
    </>
  ),
  Funcional: (
    <>
      <path d="M8.4 11.2 7.5 6.9A2.4 2.4 0 0 1 9.8 4h4.4a2.4 2.4 0 0 1 2.3 2.9l-.9 4.3" />
      <path d="M9.2 20.5a6 6 0 1 1 5.6 0z" />
    </>
  ),
  Natação: (
    <>
      <circle cx="17.6" cy="9.4" r="1.9" />
      <path d="m4.4 14.4 7.8-4.2-3.4-3.8 4.6-1.9M2.8 18.2c1.5 0 1.5 1.4 3.1 1.4s1.5-1.4 3-1.4 1.6 1.4 3.1 1.4 1.6-1.4 3.1-1.4 1.5 1.4 3 1.4 1.6-1.4 3.1-1.4" />
    </>
  ),
  Yoga: (
    <>
      <circle cx="12" cy="4.4" r="1.9" />
      <path d="M12 8.4v5.8M5.4 15.6l2.4-4.9L12 8.4l4.2 2.3 2.4 4.9M3.8 19.6l8.2-4 8.2 4M8.2 19.6h7.6" />
    </>
  ),
  Futebol: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m12 8.4 3.4 2.5-1.3 4H9.9l-1.3-4zM12 8.4V3M15.4 10.9l5.2-1.7M14.1 14.9l3.2 4.4M9.9 14.9l-3.2 4.4M8.6 10.9 3.4 9.2" />
    </>
  ),
  Dança: (
    <>
      <circle cx="12.4" cy="4.2" r="1.9" />
      <path d="M12.2 8.2 11 13.4l1.8 3.6-.8 4M11 13.4l-3.8 2.2.6 4M5.6 7.6l2.9 2 3.7-1.4 3.9-1 2-3.4" />
    </>
  ),
  Outra: <path d="M3 12h4l3-8 4 16 3-8h4" />,
};

/** Desenho da atividade; rótulo desconhecido (ou nenhum) usa o de "Outra". */
export function IconeAtividade({ atividade, className = "size-5" }: { atividade?: string | null; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      aria-hidden
    >
      {TRACOS[atividade ?? ""] ?? TRACOS.Outra}
    </svg>
  );
}
