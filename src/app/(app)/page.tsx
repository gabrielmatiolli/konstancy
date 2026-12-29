import Link from "next/link";
import { Camera, ChevronRight, MailWarning, Users } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { selecaoPessoa } from "@/lib/pessoa";
import { exigirFamilia } from "@/lib/familia";
import { checkinsDaFamilia, deveBorrar, type CheckinDoCartao } from "@/lib/consultas";
import { deDate, diasEntre, hoje, inicioDaSemana, rotuloDataCurta, rotuloDia, somarDias } from "@/lib/datas";
import { Avatar } from "@/componentes/Avatar";
import { Carrossel } from "@/componentes/Carrossel";
import { CartaoCheckin, MiniCheckin } from "@/componentes/CartaoCheckin";
import { GradeDias, type LinhaDaGrade } from "@/componentes/GradeDias";
import { InstalarApp } from "@/componentes/InstalarApp";
import { PilulaDeCheckin } from "@/componentes/PilulaDeCheckin";
import { Simbolo } from "@/componentes/Marca";
import { SurpresaDoDia } from "@/componentes/SurpresaDoDia";
import { Vazio } from "@/componentes/Vazio";

const DIAS_NO_FEED = 7;

/**
 * Início: o check-in do dia no alto, as fotos de hoje, a semana da família em
 * fitas e, embaixo, os dias anteriores em fileiras. No computador, a semana
 * fica fixa ao lado das fotos.
 */
export default async function PaginaInicio() {
  const { usuario, familia } = await exigirFamilia();
  const dia = hoje();
  const semana = diasEntre(inicioDaSemana(dia), somarDias(inicioDaSemana(dia), 6));

  // Os últimos 7 dias cobrem a semana inteira até hoje (a segunda está no máximo 6 dias atrás).
  const [checkins, membros] = await Promise.all([
    checkinsDaFamilia(familia.id, usuario.id, somarDias(dia, -(DIAS_NO_FEED - 1)), dia),
    prisma.membro.findMany({
      where: { familiaId: familia.id },
      select: { usuario: { select: selecaoPessoa } },
      orderBy: { entrouEm: "asc" },
    }),
  ]);

  const porDia = new Map<string, CheckinDoCartao[]>();
  const diasPorPessoa = new Map<string, Set<string>>();
  for (const c of checkins) {
    const d = deDate(c.dia);
    if (!porDia.has(d)) porDia.set(d, []);
    porDia.get(d)!.push(c);
    if (d >= semana[0]) {
      if (!diasPorPessoa.has(c.usuarioId)) diasPorPessoa.set(c.usuarioId, new Set());
      diasPorPessoa.get(c.usuarioId)!.add(d);
    }
  }

  const deHoje = porDia.get(dia) ?? [];
  porDia.delete(dia);
  // O mais recente de cada um: é o que o rosto na fileira abre.
  const hojePorPessoa = new Map([...deHoje].reverse().map((c) => [c.usuarioId, c]));
  const meu = hojePorPessoa.get(usuario.id);
  const visitante = { id: usuario.id, postouHoje: meu !== undefined };
  const surpresa = deHoje.some((c) => deveBorrar(c, visitante, familia.borrarAtePostar));

  // Quem mais treinou na semana primeiro; empate, quem já treinou hoje.
  const linhas: LinhaDaGrade[] = membros
    .map(({ usuario: m }) => {
      const dias = diasPorPessoa.get(m.id) ?? new Set<string>();
      return { pessoa: m, dias, total: dias.size };
    })
    .sort((a, b) => b.total - a.total || Number(b.dias.has(dia)) - Number(a.dias.has(dia)));
  const rostos = membros
    .map(({ usuario: m }) => m)
    .sort((a, b) => Number(hojePorPessoa.has(b.id)) - Number(hojePorPessoa.has(a.id)));

  return (
    <>
      <header className="mb-5 flex items-center justify-between gap-4 md:mb-8 md:justify-center md:text-center">
        <div className="min-w-0">
          <h1 className="truncate text-2xl leading-8 font-bold tracking-[-0.025em] md:text-[32px] md:leading-10">{familia.nome}</h1>
          <p className="text-[15px] text-suave first-letter:uppercase">{rotuloDataCurta(dia)}</p>
        </div>
        <span className="md:hidden">
          <Simbolo altura={34} />
        </span>
      </header>

      <PilulaDeCheckin feito={meu} />

      {checkins.length === 0 && membros.length === 1 ? (
        <Vazio icone={Users} titulo="Chame a família" texto="Envie o convite para começar a treinar junto.">
          <Link href="/familia" className="btn-primario w-full">
            Convidar
          </Link>
        </Vazio>
      ) : (
        <div className="mt-8 grid gap-10 md:mt-12 lg:grid-cols-[minmax(0,1fr)_23.5rem] lg:gap-x-16 lg:gap-y-14">
          <div className="min-w-0 space-y-6">
            <ul className="trilho gap-4 md:gap-5" aria-label="Quem treinou hoje">
              {rostos.map((m) => {
                const c = hojePorPessoa.get(m.id);
                const nome = m.id === usuario.id ? "Você" : m.nome.split(" ")[0];
                const rosto = (
                  <>
                    <Avatar usuario={m} tamanho={60} marcado={c !== undefined} />
                    <span className={`w-full truncate text-center text-[13px] ${c ? "font-semibold" : "text-suave"}`}>{nome}</span>
                    <span className="sr-only">{c ? "treinou hoje" : "ainda não treinou hoje"}</span>
                  </>
                );
                const classe = "flex w-[68px] flex-col items-center gap-2 rounded-2xl pt-1";
                return (
                  <li key={m.id}>
                    {c ? (
                      <Link href={`/checkin/${c.id}`} className={classe}>
                        {rosto}
                      </Link>
                    ) : (
                      <span className={classe}>{rosto}</span>
                    )}
                  </li>
                );
              })}
            </ul>

            {deHoje.length === 0 ? (
              <section>
                <h2 className="subtitulo">Hoje</h2>
                <div className="mt-4 flex flex-col items-center rounded-3xl bg-superficie-2 px-6 py-10 text-center">
                  <Camera className="size-8" strokeWidth={1.6} aria-hidden />
                  <p className="mt-3 text-lg font-semibold">
                    {checkins.length === 0 ? "Nenhum check-in na última semana" : "Ninguém treinou ainda hoje"}
                  </p>
                  <p className="mt-1 text-suave">
                    {checkins.length === 0 ? "Que tal abrir os trabalhos hoje?" : "A primeira foto do dia pode ser a sua."}
                  </p>
                </div>
              </section>
            ) : surpresa ? (
              <section>
                <h2 className="subtitulo">Hoje</h2>
                <p className="mt-0.5 mb-4 text-[15px] text-suave">
                  {hojePorPessoa.size} de {membros.length} já treinaram
                </p>
                <SurpresaDoDia checkins={deHoje} />
              </section>
            ) : (
              <Carrossel titulo="Hoje" detalhe={`${hojePorPessoa.size} de ${membros.length} já treinaram`}>
                {deHoje.map((c, i) => (
                  <div key={c.id} className={deHoje.length === 1 ? "w-full" : "w-[82%] max-w-80 md:w-[calc(50%-0.5rem)] md:max-w-none"}>
                    <CartaoCheckin checkin={c} sozinho={deHoje.length === 1} prioridade={i === 0} />
                  </div>
                ))}
              </Carrossel>
            )}
          </div>

          <aside className="space-y-4 lg:sticky lg:top-28 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
            <section className="cartao px-4 pt-5 pb-3 lg:rounded-3xl lg:border-0 lg:px-6 lg:pt-6 lg:pb-4 lg:shadow-2">
              <h2 className="subtitulo mb-3">Semana da família</h2>
              <GradeDias linhas={linhas} colunas={semana} hoje={dia} euId={usuario.id} rotulo="Treinos da semana por pessoa" />
            </section>

            {!usuario.emailVerificado && (
              <Link
                href="/confirmar-email?depois=/"
                className="cartao flex items-center gap-4 p-5 transition-colors hover:bg-superficie-2"
              >
                <MailWarning className="size-6 shrink-0" aria-hidden />
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">Confirme seu e-mail</span>
                  <span className="block text-[15px] text-suave">Sem isso, não dá para recuperar a senha.</span>
                </span>
                <ChevronRight className="size-5 shrink-0 text-suave" aria-hidden />
              </Link>
            )}

            <InstalarApp dispensavel />
          </aside>

          <div className="min-w-0 space-y-10 lg:space-y-12">
            {[...porDia.entries()].map(([d, lista]) => (
              <Carrossel
                key={d}
                titulo={rotuloDia(d)}
                detalhe={`${lista.length} check-in${lista.length === 1 ? "" : "s"}`}
                className="leve"
              >
                {lista.map((c) => (
                  <div key={c.id} className="w-[58%] max-w-60 md:w-[calc((100%-2rem)/3)] md:max-w-none">
                    <MiniCheckin checkin={c} />
                  </div>
                ))}
              </Carrossel>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
