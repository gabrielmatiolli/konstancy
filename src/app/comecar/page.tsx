import { redirect } from "next/navigation";
import { Ticket, UsersRound } from "lucide-react";
import { exigirUsuario } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { DIAS_DE_TESTE, planoPorId } from "@/lib/planos";
import { assinarNovaFamilia } from "@/acoes/assinatura";
import { entrarNaFamilia } from "@/acoes/familia";
import { sair } from "@/acoes/auth";
import { Formulario } from "@/componentes/Formulario";
import { Marca } from "@/componentes/Marca";
import { SeletorDePlano } from "@/componentes/SeletorDePlano";

export const metadata = { title: "Começar" };

/** Onboarding de quem ainda não está em nenhuma família. */
export default async function PaginaComecar({ searchParams }: PageProps<"/comecar">) {
  const usuario = await exigirUsuario();
  if (await prisma.membro.count({ where: { usuarioId: usuario.id } })) redirect("/");
  const plano = planoPorId((await searchParams).plano);

  const convite = (
    <section className="cartao p-5">
      <div className="mb-4 flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-xl bg-marca-suave text-marca-forte">
          <Ticket className="size-5" />
        </span>
        <div>
          <h2 className="font-normal">Recebi um convite</h2>
          <p className="text-sm text-suave">Digite o código que te mandaram.</p>
        </div>
      </div>
      <Formulario acao={entrarNaFamilia} textoBotao="Entrar na família">
        <input
          name="codigo"
          placeholder="K7M2QX"
          aria-label="Código de convite"
          autoCapitalize="characters"
          autoComplete="off"
          required
          className="campo text-center text-xl font-normal tracking-[0.3em] uppercase"
        />
      </Formulario>
    </section>
  );

  const novaFamilia = (
    <section className="cartao p-5">
      <div className="mb-4 flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-xl bg-superficie-2 text-suave">
          <UsersRound className="size-5" />
        </span>
        <div>
          <h2 className="font-normal">Sou o primeiro</h2>
          <p className="text-sm text-suave">Crie a família e convide o pessoal.</p>
        </div>
      </div>
      <Formulario acao={assinarNovaFamilia} textoBotao="Continuar para o pagamento" textoEnviando="Indo para o pagamento…">
        <input name="nome" placeholder="Ex.: Família Silva" aria-label="Nome da família" required maxLength={80} className="campo" />
        <SeletorDePlano selecionado={plano?.id} />
        <p className="text-sm text-suave">
          {DIAS_DE_TESTE} dias grátis na primeira assinatura. Só quem cria a família paga, e dá para cancelar quando quiser.
        </p>
      </Formulario>
    </section>
  );

  return (
    <main className="mx-auto w-full max-w-sm space-y-5 px-5 py-10">
      <div className="mb-2 flex flex-col items-center text-center">
        <Marca tamanho={56} />
        <h1 className="mt-4 text-[26px] font-light">Oi, {usuario.nome.split(" ")[0]}!</h1>
        <p className="text-suave">{plano ? "Falta pouco para começar." : "Para começar, entre na família de vocês."}</p>
      </div>

      {/* Quem escolheu um plano na landing vê primeiro a criação da família. */}
      {plano ? novaFamilia : convite}

      <div className="flex items-center gap-3 text-sm text-suave">
        <span className="h-px flex-1 bg-borda" /> ou <span className="h-px flex-1 bg-borda" />
      </div>

      {plano ? convite : novaFamilia}

      <form action={sair} className="text-center">
        <button className="min-h-11 px-4 text-sm font-medium text-suave">Sair da conta</button>
      </form>
    </main>
  );
}
