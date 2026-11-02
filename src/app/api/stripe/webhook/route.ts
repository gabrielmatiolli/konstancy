import type Stripe from "stripe";
import { sincronizarAssinatura } from "@/lib/assinatura";
import { stripe } from "@/lib/stripe";

/**
 * Eventos da Stripe. Tudo que importa vem na própria assinatura: criada,
 * renovada, em atraso, cancelada ou com plano trocado. Erro aqui responde 500
 * de propósito, para a Stripe tentar de novo.
 */
export async function POST(request: Request) {
  const segredo = process.env.STRIPE_WEBHOOK_SECRET;
  if (!segredo) return new Response("STRIPE_WEBHOOK_SECRET não configurado.", { status: 500 });

  // A assinatura do evento é calculada sobre o corpo exato: precisa do texto cru.
  const corpo = await request.text();
  let evento: Stripe.Event;
  try {
    evento = stripe().webhooks.constructEvent(corpo, request.headers.get("stripe-signature") ?? "", segredo);
  } catch {
    return new Response("Assinatura inválida.", { status: 400 });
  }

  switch (evento.type) {
    case "customer.subscription.created":
    case "customer.subscription.updated":
    case "customer.subscription.deleted":
      await sincronizarAssinatura(evento.data.object, new Date(evento.created * 1000));
  }
  return Response.json({ recebido: true });
}
