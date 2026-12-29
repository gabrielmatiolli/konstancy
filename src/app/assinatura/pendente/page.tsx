import { redirect } from "next/navigation";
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
    <div className="coluna px-5 py-6 md:py-10">
      <header className="flex items-center justify-between gap-4">
        <Marca />
        <form action={sair}>
          <button className="link min-h-11 text-[15px]">Sair da conta</button>
        </form>
      </header>

      <main className="mt-10 md:mt-16">
        <h1 className="titulo-pagina">{familia.nome} está em pausa</h1>
        <p className="mt-2 text-lg text-pretty text-suave">
          A assinatura terminou, mas os check-ins e as fotos continuam guardados.
        </p>

        {papel === "ADMIN" ? (
          <section className="cartao mt-8 rounded-3xl p-5 sm:p-7">
            <h2 className="subtitulo">Reativar a família</h2>
            <p className="mt-1 mb-6 text-suave">Volta tudo na hora, do jeito que estava.</p>
            <Formulario acao={reativarAssinatura} textoBotao="Reativar assinatura" textoEnviando="Indo para o pagamento…" className="space-y-6">
              <SeletorDePlano
                selecionado={planoPorId(assinatura.plano)!.membros >= membros ? assinatura.plano : "GRANDE"}
                minimo={membros}
              />
            </Formulario>
          </section>
        ) : (
          <p className="mt-8 rounded-2xl bg-superficie-2 p-5">Peça para um administrador da família reativar a assinatura.</p>
        )}

        {outras.length > 0 && (
          <section className="mt-10">
            <h2 className="subtitulo">Suas outras famílias</h2>
            <ul className="mt-2 divide-y divide-borda">
              {outras.map(({ familia: f }) => (
                <li key={f.id} className="flex min-h-18 items-center justify-between gap-4 py-3">
                  <span className="min-w-0 truncate font-semibold">{f.nome}</span>
                  <form action={trocarFamiliaAtiva.bind(null, f.id)}>
                    <button className="btn-suave min-h-11 px-5 text-[15px]">Abrir</button>
                  </form>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mt-8 border-t border-borda pt-3">
          <BotaoConfirmar
            acao={sairDaFamilia}
            pergunta={`Sair de ${familia.nome}?`}
            detalhe="Você para de ver os check-ins e sai dos desafios desta família."
            textoConfirmar="Sair"
            className="min-h-12 font-semibold text-perigo hover:underline"
          >
            Sair desta família
          </BotaoConfirmar>
        </div>
      </main>
    </div>
  );
}
