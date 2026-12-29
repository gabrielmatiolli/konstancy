import Link from "next/link";
import { ChevronRight, Gift, Plus, Trophy } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { selecaoPessoa } from "@/lib/pessoa";
import { exigirFamilia } from "@/lib/familia";
import { fotosDoDesafio, jaFezCheckinHoje } from "@/lib/consultas";
import { calcularPlacar, statusDoDesafio, type StatusDoDesafio } from "@/lib/desafios";
import { deDate, diferencaEmDias, hoje, rotuloCurto } from "@/lib/datas";
import { PilhaDeAvatares } from "@/componentes/Avatar";
import { ColagemDoDesafio } from "@/componentes/ColagemDoDesafio";
import { Topo } from "@/componentes/Topo";
import { Vazio } from "@/componentes/Vazio";

export const metadata = { title: "Desafios" };

export default async function PaginaDesafios() {
  const { usuario, familia } = await exigirFamilia();
  const [desafios, postouHoje] = await Promise.all([
    prisma.desafio.findMany({
      where: { familiaId: familia.id },
      orderBy: { dataFim: "desc" },
      include: { participantes: { select: { usuario: { select: selecaoPessoa } }, orderBy: { entrouEm: "asc" } } },
    }),
    jaFezCheckinHoje(familia.id, usuario.id),
  ]);

  const grupos: Record<StatusDoDesafio, typeof desafios> = { ativo: [], agendado: [], encerrado: [] };
  for (const d of desafios) grupos[statusDoDesafio(d)].push(d);

  // Só os ativos precisam do placar (posição e progresso) e das fotos na lista.
  const ativos = await Promise.all(
    grupos.ativo.map(async (d) => {
      const [placar, fotos] = await Promise.all([
        calcularPlacar(d),
        fotosDoDesafio(d, { id: usuario.id, postouHoje }, familia.borrarAtePostar, 3 * grupos.ativo.length),
      ]);
      return { ...d, placar, fotos };
    }),
  );
  // Os períodos se cruzam: cada cartão começa pelas fotos que os anteriores não mostraram.
  const jaMostradas = new Set<string>();
  for (const d of ativos) {
    d.fotos = [...d.fotos.filter((f) => !jaMostradas.has(f.id)), ...d.fotos.filter((f) => jaMostradas.has(f.id))].slice(0, 3);
    for (const f of d.fotos) jaMostradas.add(f.id);
  }
  const dia = hoje();
  const periodo = (d: (typeof desafios)[number]) => `${rotuloCurto(deDate(d.dataInicio))} a ${rotuloCurto(deDate(d.dataFim))}`;

  return (
    <>
      <Topo
        titulo="Desafios"
        subtitulo={familia.nome}
        acao={
          desafios.length > 0 && (
            <Link href="/desafios/novo" className="btn-primario min-h-11 shrink-0 px-5 text-[15px]">
              <Plus className="size-5" strokeWidth={2.2} aria-hidden /> Novo
            </Link>
          )
        }
      />

      {desafios.length === 0 && (
        <Vazio
          icone={Trophy}
          titulo="Nenhum desafio ainda"
          texto="Combine um prazo e um prêmio. Vence quem treinar em mais dias."
        >
          <Link href="/desafios/novo" className="btn-primario w-full">
            Criar o primeiro desafio
          </Link>
        </Vazio>
      )}

      <div className="space-y-12">
        {ativos.length > 0 && (
          <section>
            <h2 className="subtitulo mb-4">Valendo agora</h2>
            <ul className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
              {ativos.map(({ placar, fotos, ...d }) => {
                const minha = placar.linhas.find((l) => l.usuarioId === usuario.id);
                const restam = diferencaEmDias(dia, deDate(d.dataFim));
                return (
                  <li key={d.id}>
                    <Link href={`/desafios/${d.id}`} className="group block rounded-3xl">
                      <span className="relative block">
                        <ColagemDoDesafio fotos={fotos} sizes="(max-width: 48rem) 90vw, 22rem" className="aspect-4/3 rounded-3xl" />
                        <span className="pilula absolute top-3 left-3">
                          {restam === 0 ? "Último dia" : `Falta${restam === 1 ? "" : "m"} ${restam} dia${restam === 1 ? "" : "s"}`}
                        </span>
                      </span>
                      <span className="mt-3.5 block text-lg leading-6 font-semibold tracking-[-0.01em] text-balance wrap-anywhere">{d.titulo}</span>
                      <span className="mt-1 flex gap-1.5 text-[15px] text-suave">
                        <Gift className="mt-[3px] size-4 shrink-0" aria-hidden />
                        <span className="line-clamp-2 text-pretty wrap-anywhere">{d.premio}</span>
                      </span>
                      <span className="mt-3.5 block h-1.5 overflow-hidden rounded-full bg-superficie-3" aria-hidden>
                        <span
                          className="block h-full rounded-full bg-marca-viva"
                          style={{ width: `${(placar.diasDecorridos / placar.totalDias) * 100}%` }}
                        />
                      </span>
                      <span className="mt-2 flex justify-between gap-3 text-sm">
                        <span className="text-suave tabular-nums">
                          Dia {placar.diasDecorridos} de {placar.totalDias}
                        </span>
                        {minha && <span className="font-semibold">Você está em {minha.posicao}º</span>}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        {grupos.agendado.length > 0 && (
          <section>
            <h2 className="subtitulo mb-4">Vão começar</h2>
            <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {grupos.agendado.map((d) => (
                <li key={d.id}>
                  <Link href={`/desafios/${d.id}`} className="cartao block h-full p-5 transition-shadow duration-200 hover:shadow-2">
                    <span className="block text-lg leading-6 font-semibold tracking-[-0.01em] text-balance wrap-anywhere">{d.titulo}</span>
                    <span className="mt-1 flex gap-1.5 text-[15px] text-suave">
                      <Gift className="mt-[3px] size-4 shrink-0" aria-hidden />
                      <span className="line-clamp-2 text-pretty wrap-anywhere">{d.premio}</span>
                    </span>
                    <span className="mt-5 flex items-center justify-between gap-3">
                      <PilhaDeAvatares pessoas={d.participantes.map((p) => p.usuario)} />
                      <span className="text-sm font-semibold tabular-nums">{periodo(d)}</span>
                    </span>
                    <span className="sr-only">
                      {d.participantes.length} participante{d.participantes.length === 1 ? "" : "s"}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {grupos.encerrado.length > 0 && (
          <section>
            <h2 className="subtitulo mb-1">Encerrados</h2>
            <ul className="divide-y divide-borda">
              {grupos.encerrado.map((d) => (
                <li key={d.id}>
                  <Link href={`/desafios/${d.id}`} className="group flex min-h-18 items-center gap-4 py-4">
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold group-hover:underline">{d.titulo}</span>
                      <span className="block truncate text-[15px] text-suave">{d.premio}</span>
                      <span className="block text-sm text-suave tabular-nums">
                        {periodo(d)} · {d.participantes.length} participante{d.participantes.length === 1 ? "" : "s"}
                      </span>
                    </span>
                    <ChevronRight className="size-5 shrink-0 text-suave" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </>
  );
}
