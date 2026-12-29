import { redirect } from "next/navigation";
import { exigirUsuario } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { DIAS_DE_TESTE, planoPorId } from "@/lib/planos";
import { assinarNovaFamilia } from "@/acoes/assinatura";
import { entrarNaFamilia } from "@/acoes/familia";
import { sair } from "@/acoes/auth";
import { Campo } from "@/componentes/Campo";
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
    <section className="cartao rounded-3xl p-5 sm:p-7">
      <h2 className="subtitulo">Recebi um convite</h2>
      <p className="mt-1 mb-5 text-suave">Digite o código que te mandaram.</p>
      <Formulario acao={entrarNaFamilia} textoBotao="Entrar na família">
        <Campo
          rotulo="Código de convite"
          name="codigo"
          placeholder="K7M2QX"
          autoCapitalize="characters"
          autoComplete="off"
          spellCheck={false}
          required
          className="font-semibold tracking-[0.18em] uppercase"
        />
      </Formulario>
    </section>
  );

  const novaFamilia = (
    <section className="cartao rounded-3xl p-5 sm:p-7">
      <h2 className="subtitulo">Sou o primeiro</h2>
      <p className="mt-1 mb-5 text-suave">Crie a família e convide o pessoal.</p>
      <Formulario
        acao={assinarNovaFamilia}
        textoBotao="Continuar para o pagamento"
        textoEnviando="Indo para o pagamento…"
        className="space-y-6"
      >
        <Campo rotulo="Nome da família" name="nome" placeholder="Ex.: Família Silva" required maxLength={80} />
        <SeletorDePlano selecionado={plano?.id} />
        <p className="text-[15px] text-suave">
          {DIAS_DE_TESTE} dias grátis na primeira assinatura. Só quem cria a família paga, e dá para cancelar quando quiser.
        </p>
      </Formulario>
    </section>
  );

  return (
    <div className="mx-auto w-full max-w-[60rem] px-5 py-6 md:px-10 md:py-10">
      <header className="flex items-center justify-between gap-4">
        <Marca />
        <form action={sair}>
          <button className="link min-h-11 text-[15px]">Sair da conta</button>
        </form>
      </header>
      <main className="mt-10 md:mt-16">
        <h1 className="titulo-pagina">Oi, {usuario.nome.split(" ")[0]}!</h1>
        <p className="mt-1 text-lg text-suave">
          {plano ? "Falta pouco para começar." : "Para começar, entre na família de vocês."}
        </p>
        {/* Quem escolheu um plano na landing vê primeiro a criação da família. */}
        <div className="mt-8 grid gap-5 md:grid-cols-2 md:items-start md:gap-6">
          {plano ? novaFamilia : convite}
          {plano ? convite : novaFamilia}
        </div>
      </main>
    </div>
  );
}
