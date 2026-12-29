import "server-only";
import type Stripe from "stripe";
import { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { codigoConviteLivre } from "@/lib/familia";
import { planoPorId, usoLiberado } from "@/lib/planos";

function dataDaStripe(segundos: number | null | undefined) {
  return segundos ? new Date(segundos * 1000) : null;
}

/**
 * Aplica o estado de uma assinatura da Stripe no banco. É o único caminho de
 * escrita: webhook, tela de retorno do Checkout e troca de plano passam por
 * aqui, em qualquer ordem e quantas vezes for.
 *
 * A família só nasce com a assinatura liberada, a partir do metadata gravado no
 * Checkout. `evento` é o instante do evento da Stripe; quem lê a assinatura
 * direto da API não passa nada, porque já tem o estado mais novo.
 */
export async function sincronizarAssinatura(assinatura: Stripe.Subscription, evento?: Date) {
  const item = assinatura.items.data[0];
  const plano = planoPorId(item?.price.metadata.plano);
  if (!plano) {
    console.error(`Assinatura ${assinatura.id} com preço fora do catálogo.`);
    return;
  }

  const periodoFimEm = dataDaStripe(item.current_period_end);
  const dados = {
    plano: plano.id,
    status: assinatura.status,
    stripeClienteId: typeof assinatura.customer === "string" ? assinatura.customer : assinatura.customer.id,
    stripeAssinaturaId: assinatura.id,
    periodoFimEm,
    cancelaEm: assinatura.cancel_at_period_end ? periodoFimEm : dataDaStripe(assinatura.cancel_at),
  };

  const existente = await prisma.assinatura.findUnique({
    where: { stripeAssinaturaId: assinatura.id },
    select: { id: true, eventoEm: true },
  });
  if (existente) {
    if (evento && evento < existente.eventoEm) return;
    await prisma.assinatura.update({ where: { id: existente.id }, data: { ...dados, ...(evento && { eventoEm: evento }) } });
    return;
  }

  // Daqui em diante a assinatura é nova para o banco. Sem pagamento liberado não
  // há o que criar (e um "canceled" atrasado de uma assinatura antiga para aqui).
  if (!usoLiberado(assinatura.status)) return;
  const { usuarioId, nomeFamilia, familiaId } = assinatura.metadata;
  const eventoEm = evento ?? new Date(0);

  if (familiaId) {
    // Reativação: a família já existe e a assinatura anterior terminou.
    const atual = await prisma.assinatura.findUnique({ where: { familiaId }, select: { status: true } });
    if (!atual || usoLiberado(atual.status)) return;
    await prisma.assinatura.update({
      where: { familiaId },
      data: { ...dados, eventoEm, responsavelId: usuarioId },
    });
    return;
  }

  if (!usuarioId || !nomeFamilia) {
    console.error(`Assinatura ${assinatura.id} sem os dados da família no metadata.`);
    return;
  }
  const codigoConvite = await codigoConviteLivre();
  try {
    await prisma.$transaction(async (tx) => {
      const familia = await tx.familia.create({
        data: {
          nome: nomeFamilia,
          codigoConvite,
          membros: { create: { usuarioId, papel: "ADMIN" } },
          assinatura: { create: { ...dados, eventoEm, responsavelId: usuarioId } },
        },
      });
      await tx.usuario.update({ where: { id: usuarioId }, data: { familiaAtivaId: familia.id } });
    });
  } catch (erro) {
    // Webhook e tela de retorno chegaram juntos: o outro já criou a família, e
    // a transação desfez esta.
    if (erro instanceof Prisma.PrismaClientKnownRequestError && erro.code === "P2002") return;
    throw erro;
  }
}

/**
 * Por que alguém novo não pode entrar na família agora, ou null se pode.
 * Família fundadora (sem assinatura) não tem limite.
 */
export async function erroParaEntrar(familiaId: string, db: Prisma.TransactionClient = prisma): Promise<string | null> {
  const assinatura = await db.assinatura.findUnique({ where: { familiaId }, select: { plano: true, status: true } });
  if (!assinatura) return null;
  if (!usoLiberado(assinatura.status)) return "A assinatura dessa família está suspensa. Fale com quem te convidou.";
  const limite = planoPorId(assinatura.plano)!.membros;
  if ((await db.membro.count({ where: { familiaId } })) >= limite) {
    return `Essa família já está completa (${limite} pessoas). Peça para quem assina mudar de plano.`;
  }
  return null;
}

/**
 * Põe a pessoa na família, respeitando o plano. Devolve a mensagem de erro, ou
 * null se deu certo. Trava a linha da família para dois convites simultâneos
 * não passarem da última vaga.
 */
export async function adicionarMembro(usuarioId: string, familiaId: string): Promise<string | null> {
  return prisma.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT id FROM "Familia" WHERE id = ${familiaId} FOR UPDATE`;

    const membro = await tx.membro.findUnique({ where: { usuarioId_familiaId: { usuarioId, familiaId } } });
    if (membro) return null;

    const erro = await erroParaEntrar(familiaId, tx);
    if (erro) return erro;

    await tx.membro.create({ data: { usuarioId, familiaId } });
    return null;
  });
}
