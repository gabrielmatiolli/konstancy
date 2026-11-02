import Link from "next/link";
import { redirect } from "next/navigation";
import type Stripe from "stripe";
import { Loader2 } from "lucide-react";
import { exigirUsuario } from "@/lib/auth";
import { sincronizarAssinatura } from "@/lib/assinatura";
import { usoLiberado } from "@/lib/planos";
import { stripe } from "@/lib/stripe";

export const metadata = { title: "Confirmando pagamento" };

/** Retorno do Checkout. Não espera o webhook: a família já abre pronta para convidar. */
export default async function PaginaConcluida({ searchParams }: PageProps<"/assinatura/concluida">) {
  const usuario = await exigirUsuario();
  const { sessao } = await searchParams;
  const id = typeof sessao === "string" ? sessao : "";

  let liberada = false;
  if (id) {
    try {
      const checkout = await stripe().checkout.sessions.retrieve(id, { expand: ["subscription"] });
      const assinatura = checkout.subscription as Stripe.Subscription | null;
      if (assinatura?.metadata.usuarioId === usuario.id) {
        await sincronizarAssinatura(assinatura);
        liberada = usoLiberado(assinatura.status);
      }
    } catch (erro) {
      console.error("Falha ao conferir o Checkout", erro);
    }
  }
  if (liberada) redirect("/familia");

  return (
    <main className="mx-auto flex min-h-svh w-full max-w-sm flex-col items-center justify-center gap-3 px-5 text-center">
      <Loader2 className="size-8 animate-spin text-marca-forte" />
      <h1 className="text-xl font-light">Confirmando seu pagamento</h1>
      <p className="text-[15px] text-suave">Costuma levar poucos segundos. Se já pagou, sua família aparece em seguida.</p>
      <Link href={`/assinatura/concluida?sessao=${id}`} className="btn-suave mt-2 w-full">
        Verificar de novo
      </Link>
      <Link href="/" className="min-h-11 text-[15px] font-medium text-suave">
        Ir para o início
      </Link>
    </main>
  );
}
