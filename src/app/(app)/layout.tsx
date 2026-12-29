import Link from "next/link";
import { exigirFamilia } from "@/lib/familia";
import { NavInferior } from "@/componentes/NavInferior";

/** Todas as telas logadas: exige família e reserva espaço para a navegação inferior. */
export default async function LayoutApp({ children }: { children: React.ReactNode }) {
  const { usuario, assinatura } = await exigirFamilia();
  const cobrancaFalhou = assinatura?.status === "past_due" && assinatura.responsavelId === usuario.id;
  return (
    <>
      <main className="mx-auto w-full max-w-lg px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[calc(var(--altura-nav)+env(safe-area-inset-bottom)+1.5rem)]">
        {cobrancaFalhou && (
          <Link href="/assinatura" className="erro mb-4 block">
            Não conseguimos cobrar a assinatura. Toque para atualizar o cartão.
          </Link>
        )}
        {children}
      </main>
      <NavInferior />
    </>
  );
}
