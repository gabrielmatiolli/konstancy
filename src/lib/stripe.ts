import "server-only";
import { headers } from "next/headers";
import Stripe from "stripe";

let cliente: Stripe | undefined;

/** Criado na primeira chamada: sem a chave, o resto do app segue funcionando. */
export function stripe() {
  const chave = process.env.STRIPE_SECRET_KEY;
  if (!chave) throw new Error("STRIPE_SECRET_KEY não configurada. Veja o .env.example.");
  cliente ??= new Stripe(chave);
  return cliente;
}

/** Endereço do app para os retornos da Stripe (Checkout e portal). */
export async function urlDoApp() {
  const configurada = process.env.NEXT_PUBLIC_SITE_URL;
  if (configurada) return configurada.replace(/\/$/, "");
  return (await headers()).get("origin") ?? "http://localhost:3000";
}
