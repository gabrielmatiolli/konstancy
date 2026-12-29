import Link from "next/link";
import { Check } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { selecaoPessoa } from "@/lib/pessoa";
import { exigirFamilia } from "@/lib/familia";
import { deDate, diasEntre, hoje, paraDate, rotuloCurto, rotuloSemana, somarDias } from "@/lib/datas";
import { deveBorrar, jaFezCheckinHoje } from "@/lib/consultas";
import { Avatar } from "@/componentes/Avatar";
import { FotoCheckin } from "@/componentes/FotoCheckin";
import { Topo } from "@/componentes/Topo";

export const metadata = { title: "Painel" };

/**
 * Tamanho das fotos por período. No celular a grade rola de lado; 7 dias cabem
 * num tablet e 14 no computador, e aí ocupam a largura toda e viram um mural.
 */
const PERIODOS = [
  { dias: 7, tabela: "md:w-full md:table-fixed", celula: "w-16 rounded-2xl md:w-full md:rounded-cartao" },
  { dias: 14, tabela: "lg:w-full lg:table-fixed", celula: "w-14 rounded-miniatura lg:w-full" },
  { dias: 30, tabela: "", celula: "w-13 rounded-miniatura" },
] as const;

/**
 * Visão geral: uma linha por pessoa, uma coluna por dia (hoje primeiro). No
 * celular a grade rola de lado com a coluna dos nomes fixa. Células usam a
 * miniatura de 240px — 30 dias × a família inteira ainda é leve no 4G.
 */
export default async function PaginaPainel({ searchParams }: PageProps<"/painel">) {
  const { usuario, familia } = await exigirFamilia();
  const { dias: bruto } = await searchParams;
  const { dias: periodo, tabela, celula } = PERIODOS.find((p) => String(p.dias) === bruto) ?? PERIODOS[0];

  const fim = hoje();
  const inicio = somarDias(fim, -(periodo - 1));
  const colunas = diasEntre(inicio, fim).reverse();

  const [membros, checkins, postouHoje] = await Promise.all([
    prisma.membro.findMany({
      where: { familiaId: familia.id },
      select: { usuario: { select: selecaoPessoa } },
      orderBy: { entrouEm: "asc" },
    }),
    prisma.checkin.findMany({
      where: { familiaId: familia.id, dia: { gte: paraDate(inicio), lte: paraDate(fim) } },
      select: { id: true, usuarioId: true, dia: true },
      orderBy: { criadoEm: "asc" },
    }),
    jaFezCheckinHoje(familia.id, usuario.id),
  ]);

  // usuarioId → dia → check-ins do dia (o primeiro vira a miniatura da célula).
  const grade = new Map<string, Map<string, typeof checkins>>();
  for (const c of checkins) {
    const linha = grade.get(c.usuarioId) ?? new Map();
    const d = deDate(c.dia);
    linha.set(d, [...(linha.get(d) ?? []), c]);
    grade.set(c.usuarioId, linha);
  }

  const linhas = membros
    .map(({ usuario: m }) => ({ ...m, dias: grade.get(m.id) ?? new Map<string, typeof checkins>() }))
    .sort((a, b) => b.dias.size - a.dias.size);
  const diasAtivosTotal = linhas.reduce((n, l) => n + l.dias.size, 0);
  const nomes = "sticky left-0 z-10 bg-fundo pr-3 pl-5 text-left font-normal md:w-56 md:pl-0";

  return (
    <>
      <div className="md:flex md:items-start md:justify-between md:gap-8">
        <Topo
          titulo="Painel"
          subtitulo={
            <>
              Nestes {periodo} dias, a família somou{" "}
              <strong className="font-semibold text-texto">
                {diasAtivosTotal} dia{diasAtivosTotal === 1 ? "" : "s"} de treino
              </strong>
              . Toque numa foto para abrir.
            </>
          }
        />
        <nav aria-label="Período" className="mb-6 grid shrink-0 grid-cols-3 rounded-full bg-superficie-2 p-1 md:w-72">
          {PERIODOS.map(({ dias }) => (
            <Link
              key={dias}
              href={`/painel?dias=${dias}`}
              replace
              scroll={false}
              aria-current={dias === periodo ? "page" : undefined}
              className={`grid min-h-11 place-items-center rounded-full text-[15px] font-semibold transition-colors ${
                dias === periodo ? "bg-superficie shadow-1 dark:bg-superficie-3" : "text-suave hover:text-texto"
              }`}
            >
              {dias} dias
            </Link>
          ))}
        </nav>
      </div>

      <div className="-mx-5 overflow-x-auto overscroll-x-contain pr-5 md:mx-0 md:pr-0">
        <table className={`border-separate border-spacing-0 ${tabela}`}>
          <thead>
            <tr>
              <th className={`${nomes} pb-2`}>
                <span className="sr-only">Pessoa</span>
              </th>
              {colunas.map((d) => (
                <th key={d} className="px-[3px] pb-2 text-center text-[13px] leading-[1.3] font-normal text-suave">
                  <span className={`block first-letter:uppercase ${d === fim ? "font-bold text-texto" : ""}`}>
                    {d === fim ? "Hoje" : rotuloSemana(d)}
                  </span>
                  <span className="block tabular-nums">{rotuloCurto(d)}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {linhas.map((m) => {
              const eu = m.id === usuario.id;
              return (
                <tr key={m.id}>
                  <th scope="row" className={`${nomes} py-[3px]`}>
                    <span className="flex w-14 flex-col items-center gap-1 text-center md:w-auto md:flex-row md:gap-3 md:text-left">
                      <Avatar usuario={m} tamanho={40} />
                      <span className="w-full min-w-0 md:flex-1">
                        <span className="block truncate text-[13px] font-semibold md:text-base">
                          {eu ? "Você" : <><span className="md:hidden">{m.nome.split(" ")[0]}</span><span className="hidden md:inline">{m.nome}</span></>}
                        </span>
                        <span className="hidden text-sm text-suave tabular-nums md:block">
                          {m.dias.size} de {periodo} dias
                        </span>
                        <span className="sr-only md:hidden">
                          {m.dias.size} de {periodo} dias
                        </span>
                      </span>
                    </span>
                  </th>
                  {colunas.map((d) => {
                    const doDia = m.dias.get(d);
                    const primeiro = doDia?.[0];
                    const borrado = primeiro && deveBorrar(primeiro, { id: usuario.id, postouHoje }, familia.borrarAtePostar);
                    return (
                      <td key={d} className="p-[3px]">
                        {primeiro ? (
                          <Link
                            href={`/checkin/${primeiro.id}`}
                            className={`relative block transition-[filter] duration-150 hover:brightness-90 ${celula}`}
                            aria-label={`${eu ? "Você" : m.nome}, ${d === fim ? "hoje" : rotuloCurto(d)}`}
                          >
                            <FotoCheckin
                              checkin={{ id: primeiro.id }}
                              versao={borrado ? "borrada" : "thumb"}
                              sizes="8rem"
                              className="aspect-square rounded-[inherit]"
                            />
                            {borrado && (
                              <span className="absolute inset-0 grid place-items-center">
                                <span className="grid size-7 place-items-center rounded-full bg-white text-tinta">
                                  <Check className="size-4" strokeWidth={3} aria-hidden />
                                </span>
                              </span>
                            )}
                            {doDia.length > 1 && (
                              <span className="absolute right-1 bottom-1 min-w-5 rounded-full bg-black/70 px-1.5 text-center text-xs leading-5 font-semibold text-white tabular-nums">
                                {doDia.length}
                              </span>
                            )}
                          </Link>
                        ) : (
                          // Como na fita: tracejado enquanto dá tempo, ponto quando o dia passou em branco.
                          <span
                            className={`grid aspect-square place-items-center ${celula} ${
                              d === fim ? "border-2 border-dashed border-marca-viva/50" : ""
                            }`}
                          >
                            {d !== fim && <span className="size-1.5 rounded-full bg-borda-forte/60" />}
                          </span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="text-[13px] text-suave">
              <th className={`${nomes} pt-2`}>Treinaram</th>
              {colunas.map((d) => (
                <td key={d} className="pt-2 text-center font-semibold tabular-nums">
                  {linhas.filter((m) => m.dias.has(d)).length}/{linhas.length}
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>
    </>
  );
}
