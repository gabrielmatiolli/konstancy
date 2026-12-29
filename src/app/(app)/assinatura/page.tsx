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
  const situacao = assinatura.cancelaEm
    ? `Cancelada. O acesso vai até ${dataLonga.format(assinatura.cancelaEm)}.`
    : assinatura.status === "past_due"
      ? "Pagamento em atraso. Atualize o cartão para não perder o acesso."
      : assinatura.status === "trialing"
        ? `Teste grátis até ${proxima}. A primeira cobrança é nesse dia.`
        : `Próxima cobrança em ${proxima}.`;

  return (
    <div className="space-y-6">
      <Topo voltar="/familia" titulo="Assinatura" sobretitulo={familia.nome} />

      <section className="rounded-2xl bg-floresta p-5 text-white">
        <p className="text-[11px] font-semibold tracking-[0.14em] text-sobre-floresta uppercase">Plano atual</p>
        <div className="mt-1 flex items-baseline justify-between gap-3">
          <p className="text-2xl font-light">{plano.nome}</p>
          <p className="text-lg font-light tabular-nums">{formatarPreco(plano.precoCentavos)}/mês</p>
        </div>
        <p className="mt-3 text-sm text-sobre-floresta">
          {membros} de {plano.membros} pessoas · {situacao}
        </p>
      </section>

      {responsavel ? (
        <>
          <form action={abrirPortal}>
            <button className="btn w-full">Cartão, faturas e cancelamento</button>
          </form>

          <section className="space-y-2">
            <h2 className="subtitulo">Trocar de plano</h2>
            <ul className="cartao divide-y divide-borda overflow-hidden">
              {PLANOS.filter((p) => p.id !== plano.id).map((p) => (
                <li key={p.id} className="flex min-h-16 items-center gap-3 px-4 py-2">
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium">{p.nome}</span>
                    <span className="block text-sm text-suave">
                      Até {p.membros} pessoas · {formatarPreco(p.precoCentavos)}/mês
                    </span>
                  </span>
                  {membros > p.membros ? (
                    <span className="text-right text-xs text-suave">Vocês são {membros}</span>
                  ) : (
                    <BotaoConfirmar
                      acao={trocarPlano.bind(null, p.id)}
                      pergunta={`Trocar para ${p.nome}?`}
                      detalhe={`Passa a custar ${formatarPreco(p.precoCentavos)} por mês. A diferença deste período entra na próxima fatura.`}
                      textoConfirmar="Trocar"
                      perigo={false}
                      className="btn-suave min-h-10 px-4 text-sm"
                    >
                      Trocar
                    </BotaoConfirmar>
                  )}
                </li>
              ))}
            </ul>
          </section>
        </>
      ) : (
        <p className="cartao p-4 text-center text-[15px] text-suave">
          Quem cuida da assinatura é {quemAssina?.nome ?? "outra pessoa da família"}.
        </p>
      )}
    </div>
  );
}
