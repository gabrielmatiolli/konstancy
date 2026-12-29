/**
 * Símbolo do Konstancy: um K montado com dias. A haste é uma sequência — dias
 * seguidos viram uma barra, como na fita da semana — e cada bolinha é um dia
 * solto. A última, na ponta de baixo, é o dia de hoje.
 */
const DIAS = [
  [17, 26],
  [25.5, 16],
  [34, 6],
  [25.5, 36],
];

export function Simbolo({ altura = 32 }: { altura?: number }) {
  return (
    <svg viewBox="0 0 40 52" height={altura} width={(altura * 40) / 52} className="shrink-0" aria-hidden>
      <rect width="11" height="52" rx="5.5" className="fill-marca-viva" />
      {DIAS.map(([x, y]) => (
        <circle key={y} cx={x} cy={y} r="5.5" className="fill-marca-viva" />
      ))}
      <circle cx="34" cy="46" r="5.5" className="fill-texto" />
    </svg>
  );
}

/** Símbolo e nome. `altura` é a do símbolo; o nome acompanha. */
export function Marca({ altura = 28 }: { altura?: number }) {
  return (
    <span className="inline-flex items-center gap-2.5 text-texto">
      <Simbolo altura={altura} />
      <span translate="no" className="leading-none font-bold tracking-[-0.035em]" style={{ fontSize: altura * 0.9 }}>
        konstancy
      </span>
    </span>
  );
}
