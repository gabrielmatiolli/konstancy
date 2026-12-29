import { redirect } from "next/navigation";
import { CreditCard } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { familiaAtual } from "@/lib/familia";
import { planoPorId, usoLiberado } from "@/lib/planos";
import { reativarAssinatura } from "@/acoes/assinatura";
import { sair } from "@/acoes/auth";
import { sairDaFamilia, trocarFamiliaAtiva } from "@/acoes/familia";
import { BotaoConfirmar } from "@/componentes/BotaoConfirmar";
import { Formulario } from "@/componentes/Formulario";
import { Marca } from "@/componentes/Marca";
import { SeletorDePlano } from "@/componentes/SeletorDePlano";

export const metadata = { title: "Assinatura suspensa" };

/** Para onde vai quem abre uma família sem assinatura ativa. Fotos e histórico ficam guardados. */
export default async function PaginaAssinaturaPendente() {
  const { usuario, familia, papel, assinatura } = await familiaAtual();
  if (!assinatura || usoLiberado(assinatura.status)) redirect("/");

  const [membros, outras] = await Promise.all([
    prisma.membro.count({ where: { familiaId: familia.id } }),
    prisma.membro.findMany({
      where: { usuarioId: usuario.id, NOT: { familiaId: familia.id } },
      include: { familia: { select: { id: true, nome: true } } },
    }),
  ]);

  return (
    <main className="mx-auto w-full max-w-sm space-y-5 px-5 py-10">
      <div className="flex flex-col items-center text-center">
        <Marca tamanho={56} />
        <h1 className="mt-4 text-[26px] font-light">{familia.nome} está em pausa</h1>
        <p className="text-suave">A assinatura terminou, mas os check-ins e as fotos continuam guardados.</p>
      </div>

      {papel === "ADMIN" ? (
        <section className="cartao p-5">
          <div className="mb-4 flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-xl bg-marca-suave text-marca-forte">
              <CreditCard className="size-5" />
            </span>
            <div>
              <h2 className="font-normal">Reativar a família</h2>
              <p className="text-sm text-suave">Volta tudo na hora, do jeito que estava.</p>
            </div>
          </div>
          <Formulario acao={reativarAssinatura} textoBotao="Reativar assinatura" textoEnviando="Indo para o pagamento…">
            <SeletorDePlano
              selecionado={planoPorId(assinatura.plano)!.membros >= membros ? assinatura.plano : "GRANDE"}
              minimo={membros}
            />
          </Formulario>
        </section>
      ) : (
        <p className="cartao p-5 text-center text-[15px] text-suave">
          Peça para um administrador da família reativar a assinatura.
        </p>
      )}

      {outras.length > 0 && (
        <ul className="cartao divide-y divide-borda overflow-hidden">
          {outras.map(({ familia: f }) => (
            <li key={f.id} className="flex min-h-14 items-center justify-between px-4">
              <span className="font-medium">{f.nome}</span>
              <form action={trocarFamiliaAtiva.bind(null, f.id)}>
                <button className="btn-suave min-h-10 px-4 text-sm">Abrir</button>
              </form>
            </li>
          ))}
        </ul>
      )}

      <div className="flex flex-col items-center gap-1">
        <BotaoConfirmar
          acao={sairDaFamilia}
          pergunta={`Sair de ${familia.nome}?`}
          detalhe="Você para de ver os check-ins e sai dos desafios desta família."
          textoConfirmar="Sair"
          className="min-h-11 px-4 text-sm font-medium text-perigo"
        >
          Sair desta família
        </BotaoConfirmar>
        <form action={sair}>
          <button className="min-h-11 px-4 text-sm font-medium text-suave">Sair da conta</button>
        </form>
      </div>
    </main>
  );
}
