import { inicialDaSemana, rotuloSemana } from "@/lib/datas";
import type { Pessoa } from "@/lib/pessoa";
import { Avatar } from "@/componentes/Avatar";

export interface LinhaDaGrade {
  pessoa: Pessoa;
  /** Dias ("AAAA-MM-DD") com pelo menos um check-in. */
  dias: Set<string>;
  total: number;
  /** Posição no placar ("1º"); sem ela, a coluna não aparece. */
  posicao?: string;
  lider?: boolean;
}

const lista = new Intl.ListFormat("pt-BR");

/**
 * A assinatura visual do Konstancy: dias seguidos viram uma fita contínua, e
 * manter a constância é ver a sua crescer.
 *
 *   treinou      fita verde (um dia solto é uma bolinha)
 *   não treinou  ponto cinza, que quebra a fita
 *   hoje         anel tracejado enquanto não treinou
 *   por vir      ponto claro
 *
 * Um traçado por sequência, em SVG: sem emenda entre os dias em nenhuma largura.
 */
export function Fita({ dias, colunas, hoje }: { dias: Set<string>; colunas: string[]; hoje: string }) {
  const sequencias: { inicio: number; fim: number }[] = [];
  colunas.forEach((dia, i) => {
    if (!dias.has(dia)) return;
    const ultima = sequencias.at(-1);
    if (ultima && ultima.fim === i - 1) ultima.fim = i;
    else sequencias.push({ inicio: i, fim: i });
  });

  const treinou = colunas.filter((d) => dias.has(d)).map(rotuloSemana);
  const descricao = [
    treinou.length > 0 ? `Treinou ${lista.format(treinou)}` : "Nenhum treino",
    colunas.includes(hoje) && !dias.has(hoje) && "hoje ainda não",
  ];

  return (
    <svg
      viewBox={`0 0 ${colunas.length * 10} 10`}
      role="img"
      aria-label={descricao.filter(Boolean).join("; ")}
      className="block w-full"
    >
      {sequencias.map(({ inicio, fim }) => (
        <rect
          key={inicio}
          x={inicio * 10 + 0.8}
          y={0.8}
          width={(fim - inicio) * 10 + 8.4}
          height={8.4}
          rx={4.2}
          className="fill-marca-viva"
        />
      ))}
      {colunas.map((dia, i) => {
        if (dias.has(dia)) return null;
        const centro = { cx: i * 10 + 5, cy: 5 };
        if (dia === hoje) {
          return (
            <circle key={dia} {...centro} r={3.8} strokeWidth={0.75} strokeDasharray="1.45 .94" className="fill-none stroke-marca-viva" />
          );
        }
        return <circle key={dia} {...centro} r={0.95} className={dia > hoje ? "fill-superficie-3" : "fill-borda-forte"} />;
      })}
    </svg>
  );
}

/** Iniciais dos dias da semana, alinhadas às colunas da fita. */
export function DiasDaSemana({ colunas, hoje }: { colunas: string[]; hoje: string }) {
  return (
    <span className="flex text-xs" aria-hidden>
      {colunas.map((d) => (
        <span key={d} className={`flex-1 text-center ${d === hoje ? "font-bold" : "text-suave"}`}>
          {inicialDaSemana(d)}
        </span>
      ))}
    </span>
  );
}

/** Uma fita por pessoa: a semana da família e o placar dos desafios. */
export function GradeDias({
  linhas,
  colunas,
  hoje,
  euId,
  rotulo,
}: {
  linhas: LinhaDaGrade[];
  colunas: string[];
  hoje: string;
  euId: string;
  rotulo: string;
}) {
  const comPosicao = linhas.some((l) => l.posicao);
  // A fita encolhe em tela estreita (360px) e para em 28px por dia nas maiores.
  const gridTemplateColumns = `${comPosicao ? "1.75rem " : ""}minmax(6.25rem, 1fr) minmax(0, ${colunas.length * 28}px) 1.5rem`;

  return (
    <div>
      <div className="grid items-center gap-x-2" style={{ gridTemplateColumns }}>
        {comPosicao && <span />}
        <span />
        <DiasDaSemana colunas={colunas} hoje={hoje} />
      </div>
      <ul aria-label={rotulo}>
        {linhas.map(({ pessoa, dias, total, posicao, lider }) => {
          const eu = pessoa.id === euId;
          return (
            <li key={pessoa.id} className="grid min-h-11 items-center gap-x-2" style={{ gridTemplateColumns }}>
              {comPosicao && (
                <span className={`text-[15px] font-semibold tabular-nums ${lider ? "text-marca-forte" : "text-suave"}`}>{posicao}</span>
              )}
              <span className="flex min-w-0 items-center gap-2">
                <Avatar usuario={pessoa} tamanho={28} />
                <span className={`truncate text-[15px] ${eu ? "font-semibold" : ""}`}>{eu ? "Você" : pessoa.nome.split(" ")[0]}</span>
              </span>
              <Fita dias={dias} colunas={colunas} hoje={hoje} />
              <span className="text-right text-lg font-bold tabular-nums">
                {total}
                <span className="sr-only"> dia{total === 1 ? "" : "s"}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
