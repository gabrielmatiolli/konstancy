/**
 * Cria na Stripe o produto, os preços do catálogo e o portal do assinante.
 * Pode rodar quantas vezes for: o que já existe é reaproveitado. Rode uma vez
 * com a chave de teste e outra com a de produção.
 *
 *   npm run stripe:configurar
 */
import { config } from "dotenv";
config({ path: ".env.local", quiet: true });
config({ quiet: true });

import Stripe from "stripe";
import { chaveDoPreco, formatarPreco, PLANOS } from "../src/lib/planos";

const chave = process.env.STRIPE_SECRET_KEY;
if (!chave) throw new Error("Defina STRIPE_SECRET_KEY no .env.local.");
const stripe = new Stripe(chave);

async function produto() {
  const { data } = await stripe.products.search({ query: "metadata['app']:'konstancy'", limit: 1 });
  return data[0] ?? stripe.products.create({ name: "Konstancy", metadata: { app: "konstancy" } });
}

async function main() {
  console.log(`Modo: ${chave!.includes("_live_") ? "PRODUÇÃO" : "teste"}`);
  const { id: product } = await produto();

  for (const plano of PLANOS) {
    const lookup_key = chaveDoPreco(plano.id);
    const { data } = await stripe.prices.list({ lookup_keys: [lookup_key], active: true, limit: 1 });
    if (data[0]?.unit_amount === plano.precoCentavos) {
      console.log(`= ${plano.nome}: ${formatarPreco(plano.precoCentavos)} (já existe)`);
      continue;
    }
    // Valor mudou: o preço novo herda a chave, e quem já assina segue no antigo.
    await stripe.prices.create({
      product,
      nickname: plano.nome,
      currency: "brl",
      unit_amount: plano.precoCentavos,
      recurring: { interval: "month" },
      lookup_key,
      transfer_lookup_key: true,
      metadata: { plano: plano.id },
    });
    console.log(`+ ${plano.nome}: ${formatarPreco(plano.precoCentavos)}`);
  }

  // Sem troca de plano aqui: ela passa pelo app, que confere as vagas.
  const { data: portais } = await stripe.billingPortal.configurations.list({ active: true, limit: 100 });
  const portal =
    portais.find((p) => p.metadata?.app === "konstancy") ??
    (await stripe.billingPortal.configurations.create({
      business_profile: { headline: "Konstancy" },
      metadata: { app: "konstancy" },
      features: {
        customer_update: { enabled: true, allowed_updates: ["email"] },
        invoice_history: { enabled: true },
        payment_method_update: { enabled: true },
        subscription_cancel: { enabled: true, mode: "at_period_end" },
      },
    }));
  console.log(`\nPonha no ambiente:\nSTRIPE_PORTAL_CONFIG="${portal.id}"`);
}

main().catch((erro) => {
  console.error(erro);
  process.exit(1);
});
