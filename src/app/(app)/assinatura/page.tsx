import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { exigirFamilia } from "@/lib/familia";
import { formatarPreco, PLANOS, planoPorId } from "@/lib/planos";
import { abrirPortal, trocarPlano } from "@/acoes/assinatura";
import { BotaoConfirmar } from "@/componentes/BotaoConfirmar";
import { Topo } from "@/componentes/Topo";

export const metadata = { title: "Assinatura" };

const dataLonga = new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "America/Sao_Paulo" });

export default async function PaginaAssinatura() {
  const { usuario, familia, assinatura } = await exigirFamilia();
  if (!assinatura) redirect("/familia");

  const plano = planoPorId(assinatura.plano)!;
  const responsavel = assinatura.responsavelId === usuario.id;
  const [membros, quemAssina] = await Promise.all([
    prisma.membro.count({ where: { familiaId: familia.id } }),
    assinatura.responsavelId
      ? prisma.usuario.findUnique({ where: { id: assinatura.responsavelId }, select: { nome: true } })
      : null,
  ]);

  const proxima = assinatura.periodoFimEm && dataLonga.format(assinatura.periodoFimEm);
  const emAtraso = assinatura.status === "past_due";
  const situacao = assinatura.cancelaEm
    ? `Cancelada. O acesso vai até ${dataLonga.format(assinatura.cancelaEm)}.`
    : emAtraso
      ? "Pagamento em atraso. Atualize o cartão para não perder o acesso."
      : assinatura.status === "trialing"
        ? `Teste grátis até ${proxima}. A primeira cobrança é nesse dia.`
        : `Próxima cobrança em ${proxima}.`;

  return (
    <div className="coluna">
      <Topo voltar="/familia" titulo="Assinatura" subtitulo={familia.nome} />

      <section className="rounded-3xl bg-superficie p-6 shadow-3">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[15px] text-suave">Seu plano</p>
            <h2 className="text-2xl leading-8 font-bold tracking-[-0.02em]">{plano.nome}</h2>
          </div>
          <p className="text-right tabular-nums">
            <span className="block text-2xl leading-8 font-bold tracking-[-0.02em]">{formatarPreco(plano.precoCentavos)}</span>
            <span className="text-[15px] text-suave">por mês</span>
          </p>
        </div>
        <dl className="mt-5 divide-y divide-borda border-t border-borda">
          <div className="flex justify-between gap-4 py-3.5">
            <dt>Pessoas</dt>
            <dd className="font-semibold tabular-nums">
              {membros} de {plano.membros}
            </dd>
          </div>
          <div className="flex justify-between gap-4 py-3.5">
            <dt className="shrink-0">Quem assina</dt>
            <dd className="truncate font-semibold">{responsavel ? "Você" : (quemAssina?.nome ?? "Outra pessoa da família")}</dd>
          </div>
        </dl>
        <p className={emAtraso && !assinatura.cancelaEm ? "erro mt-2" : "mt-2 rounded-2xl bg-superficie-2 px-4 py-3 text-[15px]"}>{situacao}</p>
        {responsavel && (
          <form action={abrirPortal} className="mt-4">
            <button className={`${emAtraso ? "btn-primario" : "btn-suave"} w-full px-3`}>Cartão, faturas e cancelamento</button>
          </form>
        )}
      </section>

      {responsavel ? (
        <section className="mt-12">
          <h2 className="subtitulo">Trocar de plano</h2>
          <ul className="mt-2 divide-y divide-borda">
            {PLANOS.filter((p) => p.id !== plano.id).map((p) => (
              <li key={p.id} className="flex min-h-20 items-center gap-4 py-4">
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{p.nome}</span>
                  <span className="block text-[15px] text-suave">
                    Até {p.membros} pessoas · {formatarPreco(p.precoCentavos)}/mês
                  </span>
                </span>
                {membros > p.membros ? (
                  <span className="text-right text-sm text-suave">Vocês são {membros}</span>
                ) : (
                  <BotaoConfirmar
                    acao={trocarPlano.bind(null, p.id)}
                    pergunta={`Trocar para ${p.nome}?`}
                    detalhe={`Passa a custar ${formatarPreco(p.precoCentavos)} por mês. A diferença deste período entra na próxima fatura.`}
                    textoConfirmar="Trocar"
                    perigo={false}
                    className="btn-suave min-h-11 px-5 text-[15px]"
                  >
                    Trocar
                  </BotaoConfirmar>
                )}
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <p className="mt-6 text-center text-suave">
          Quem cuida da assinatura é {quemAssina?.nome ?? "outra pessoa da família"}.
        </p>
      )}
    </div>
  );
}
