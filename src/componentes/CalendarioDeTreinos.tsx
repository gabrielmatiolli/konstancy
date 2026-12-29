import { diasEntre, inicioDaSemana, rotuloMes, somarDias } from "@/lib/datas";
import { DiasDaSemana } from "@/componentes/GradeDias";

/**
 * As últimas semanas em calendário. Dias seguidos formam uma faixa, como datas
 * reservadas; a ponta quase reta no fim da linha diz que ela continua na de baixo.
 */
export function CalendarioDeTreinos({ dias, hoje, semanas = 5 }: { dias: Set<string>; hoje: string; semanas?: number }) {
  const inicio = somarDias(inicioDaSemana(hoje), -7 * (semanas - 1));
  const celulas = diasEntre(inicio, somarDias(inicio, 7 * semanas - 1));
  const ate = celulas.filter((d) => d <= hoje);
  const treinados = ate.filter((d) => dias.has(d)).length;

  return (
    <section className="max-w-md">
      <h2 className="subtitulo">Últimas {semanas} semanas</h2>
      <p className="mt-1 text-suave">
        Você treinou em {treinados} de {ate.length} dias.
      </p>
      <div className="mt-5" aria-hidden>
        <DiasDaSemana colunas={celulas.slice(-7)} hoje={hoje} />
        <div className="mt-2 grid grid-cols-7 gap-y-1.5">
          {celulas.map((d, i) => {
            const numero = Number(d.slice(8));
            if (dias.has(d)) {
              const pontas = [
                !dias.has(somarDias(d, -1)) ? "rounded-l-full" : i % 7 === 0 && "rounded-l-lg",
                !dias.has(somarDias(d, 1)) ? "rounded-r-full" : i % 7 === 6 && "rounded-r-lg",
              ]
                .filter(Boolean)
                .join(" ");
              return (
                <span key={d} className={`grid h-11 place-items-center bg-marca text-[15px] font-semibold text-marca-texto tabular-nums ${pontas}`}>
                  {numero}
                </span>
              );
            }
            return (
              <span key={d} className="grid h-11 place-items-center text-[15px] tabular-nums">
                <span
                  className={`grid size-10 place-items-center rounded-full ${
                    d === hoje ? "border-2 border-dashed border-marca-viva font-semibold" : "text-suave"
                  }`}
                >
                  {numero === 1 ? <span className="text-[13px] leading-none">1 {rotuloMes(d)}</span> : numero}
                </span>
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
