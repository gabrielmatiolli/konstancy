"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import type Stripe from "stripe";
import { prisma } from "@/lib/prisma";
import { exigirUsuario, type UsuarioLogado } from "@/lib/auth";
import { familiaAtual } from "@/lib/familia";
import { sincronizarAssinatura } from "@/lib/assinatura";
import { chaveDoPreco, DIAS_DE_TESTE, planoPorId, usoLiberado, type Plano } from "@/lib/planos";
import { stripe, urlDoApp } from "@/lib/stripe";
import type { EstadoDoForm } from "@/acoes/estado";

const ERRO_NA_STRIPE = "Não conseguimos falar com o pagamento agora. Tente de novo em instantes.";

/** Preços por `lookup_key`: o mesmo código serve às chaves de teste e de produção. */
async function precoDoPlano(plano: Plano) {
  const { data } = await stripe().prices.list({ lookup_keys: [chaveDoPreco(plano.id)], active: true, limit: 1 });
  if (!data[0]) throw new Error(`Preço ${chaveDoPreco(plano.id)} não existe. Rode npm run stripe:configurar.`);
  return data[0].id;
}

/** Sessão de Checkout. Os dados da família vão no metadata; ela só nasce com a assinatura liberada. */
async function criarCheckout(usuario: UsuarioLogado, plano: Plano, metadata: Record<string, string>, retorno: string) {
  const base = await urlDoApp();
  // Quem já foi cliente reaproveita o cadastro e não ganha outro teste grátis.
  const { data: clientes } = await stripe().customers.list({ email: usuario.email, limit: 1 });
  const cliente = clientes[0];

  const parametros: Stripe.Checkout.SessionCreateParams = {
    mode: "subscription",
    line_items: [{ price: await precoDoPlano(plano), quantity: 1 }],
    allowed_payment_method_types: ["card"],
    allow_promotion_codes: true,
    locale: "pt-BR",
    subscription_data: { metadata, trial_period_days: cliente ? undefined : DIAS_DE_TESTE },
    success_url: `${base}/assinatura/concluida?sessao={CHECKOUT_SESSION_ID}`,
    cancel_url: `${base}${retorno}`,
    ...(cliente ? { customer: cliente.id } : { customer_email: usuario.email }),
  };
  const sessao = await stripe().checkout.sessions.create(parametros);
  return sessao.url!;
}

const esquemaNovaFamilia = z.object({
  nome: z.string().trim().min(2, "Dê um nome para a família (2 a 80 caracteres).").max(80),
  plano: z.string(),
});

export async function assinarNovaFamilia(_: EstadoDoForm, form: FormData): Promise<EstadoDoForm> {
  const usuario = await exigirUsuario();
  const dados = esquemaNovaFamilia.safeParse(Object.fromEntries(form));
  if (!dados.success) return { erro: dados.error.issues[0].message };
  const plano = planoPorId(dados.data.plano);
  if (!plano) return { erro: "Escolha um plano." };

  // Duas abas abertas não podem virar duas assinaturas.
  if (await prisma.membro.count({ where: { usuarioId: usuario.id } })) redirect("/");

  let url: string;
  try {
    url = await criarCheckout(
      usuario,
      plano,
      { usuarioId: usuario.id, nomeFamilia: dados.data.nome },
      `/comecar?plano=${plano.id}`,
    );
  } catch (erro) {
    console.error("Falha ao criar o Checkout", erro);
    return { erro: ERRO_NA_STRIPE };
  }
  redirect(url);
}

export async function reativarAssinatura(_: EstadoDoForm, form: FormData): Promise<EstadoDoForm> {
  const { usuario, familia, papel, assinatura } = await familiaAtual();
  if (papel !== "ADMIN") return { erro: "Só administradores da família podem reativar." };
  if (!assinatura || usoLiberado(assinatura.status)) redirect("/");
  const plano = planoPorId(form.get("plano"));
  if (!plano) return { erro: "Escolha um plano." };

  const membros = await prisma.membro.count({ where: { familiaId: familia.id } });
  if (membros > plano.membros) {
    return { erro: `Vocês são ${membros} pessoas: esse plano vai até ${plano.membros}.` };
  }

  let url: string;
  try {
    url = await criarCheckout(usuario, plano, { usuarioId: usuario.id, familiaId: familia.id }, "/assinatura/pendente");
  } catch (erro) {
    console.error("Falha ao criar o Checkout", erro);
    return { erro: ERRO_NA_STRIPE };
  }
  redirect(url);
}

/** Assinatura ativa da família, desde que quem chamou seja o responsável por ela. */
async function exigirResponsavel() {
  const { usuario, familia, assinatura } = await familiaAtual();
  if (!assinatura || assinatura.responsavelId !== usuario.id) {
    throw new Error("Só quem assina pode fazer isso.");
  }
  return { familia, assinatura };
}

export async function abrirPortal() {
  const { assinatura } = await exigirResponsavel();
  const sessao = await stripe().billingPortal.sessions.create({
    customer: assinatura.stripeClienteId,
    return_url: `${await urlDoApp()}/assinatura`,
    ...(process.env.STRIPE_PORTAL_CONFIG && { configuration: process.env.STRIPE_PORTAL_CONFIG }),
  });
  redirect(sessao.url);
}

export async function trocarPlano(idDoPlano: string) {
  const { familia, assinatura } = await exigirResponsavel();
  const plano = planoPorId(idDoPlano);
  if (!plano || plano.id === assinatura.plano) return;

  const membros = await prisma.membro.count({ where: { familiaId: familia.id } });
  if (membros > plano.membros) {
    throw new Error(`Vocês são ${membros} pessoas: esse plano vai até ${plano.membros}. Remova alguém antes de trocar.`);
  }

  const atual = await stripe().subscriptions.retrieve(assinatura.stripeAssinaturaId);
  // Sobe na hora, com a diferença proporcional; o teste grátis segue sem cobrança.
  const nova = await stripe().subscriptions.update(atual.id, {
    items: [{ id: atual.items.data[0].id, price: await precoDoPlano(plano) }],
    proration_behavior: "create_prorations",
  });
  await sincronizarAssinatura(nova);
  revalidatePath("/assinatura");
}
