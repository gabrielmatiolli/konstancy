import Link from "next/link";
import { ChevronRight, CreditCard } from "lucide-react";
import { exigirFamilia } from "@/lib/familia";
import { NavInferior, NavTopo } from "@/componentes/Navegacao";
import { PularParaConteudo } from "@/componentes/PularParaConteudo";

/** Todas as telas logadas: exige família e põe a navegação em volta (embaixo no celular, no alto no computador). */
export default async function LayoutApp({ children }: { children: React.ReactNode }) {
  const { usuario, assinatura } = await exigirFamilia();
  const cobrancaFalhou = assinatura?.status === "past_due" && assinatura.responsavelId === usuario.id;
  const pessoa = { id: usuario.id, nome: usuario.nome, avatarVersao: usuario.avatarVersao };
  return (
    <>
      <PularParaConteudo />
      <NavTopo usuario={pessoa} />
      <main
        id="conteudo"
        className="mx-auto w-full max-w-[75rem] px-5 pt-[max(1rem,env(safe-area-inset-top))] pb-[calc(var(--altura-nav)+env(safe-area-inset-bottom)+2.5rem)] md:px-10 md:pt-10 md:pb-24"
      >
        {cobrancaFalhou && (
          <Link href="/assinatura" className="erro mb-6 flex items-center gap-3">
            <CreditCard className="size-5 shrink-0" aria-hidden />
            <span className="flex-1">Não conseguimos cobrar a assinatura. Toque para atualizar o cartão.</span>
            <ChevronRight className="size-5 shrink-0" aria-hidden />
          </Link>
        )}
        {children}
      </main>
      <NavInferior usuario={pessoa} />
    </>
  );
}
