import Link from "next/link";
import { redirect } from "next/navigation";
import { Ticket } from "lucide-react";
import { cadastrar } from "@/acoes/auth";
import { usuarioLogado } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { normalizarCodigo } from "@/lib/familia";
import { planoPorId } from "@/lib/planos";
import { Campo } from "@/componentes/Campo";
import { CampoSenha } from "@/componentes/CampoSenha";
import { Formulario } from "@/componentes/Formulario";
import { Topo } from "@/componentes/Topo";

export const metadata = { title: "Criar conta" };

export default async function PaginaCadastro({ searchParams }: PageProps<"/cadastro">) {
  const { codigo: bruto, plano: planoBruto } = await searchParams;
  const plano = planoPorId(planoBruto);
  if (await usuarioLogado()) redirect(plano ? `/comecar?plano=${plano.id}` : "/");
  const codigo = typeof bruto === "string" ? normalizarCodigo(bruto) : "";
  const familia = codigo
    ? await prisma.familia.findUnique({ where: { codigoConvite: codigo }, select: { nome: true } })
    : null;

  return (
    <>
      <Topo titulo="Crie sua conta" />
      {familia && (
        <p className="mb-6 flex items-center gap-3.5 rounded-2xl bg-marca-suave p-4 text-marca-forte">
          <Ticket className="size-6 shrink-0" aria-hidden />
          <span className="min-w-0 wrap-anywhere">
            Você foi convidado para <strong>{familia.nome}</strong>. Crie sua conta para entrar.
          </span>
        </p>
      )}
      <Formulario acao={cadastrar} textoBotao="Criar conta" textoEnviando="Criando…" className="space-y-6">
        <input type="hidden" name="codigo" value={familia ? codigo : ""} />
        <input type="hidden" name="plano" value={plano?.id ?? ""} />
        <div>
          <div className="grupo-de-campos">
            <Campo rotulo="Seu nome" name="nome" autoComplete="given-name" required maxLength={80} />
            <Campo rotulo="E-mail" name="email" type="email" autoComplete="email" spellCheck={false} required aria-describedby="sobre-contato" />
            <Campo
              rotulo="Celular (opcional)"
              name="telefone"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              placeholder="(11) 98765-4321"
              aria-describedby="sobre-contato"
            />
          </div>
          <p id="sobre-contato" className="dica">
            Vamos mandar um código para confirmar o e-mail; é por ele que você recupera a senha. Com o celular, dá para entrar sem
            digitar o e-mail.
          </p>
        </div>
        <div>
          <CampoSenha nova />
          <p className="dica">Pelo menos 6 caracteres.</p>
        </div>
      </Formulario>
      <p className="mt-6 border-t border-borda pt-6 text-center text-suave">
        Já tem conta?{" "}
        <Link href="/entrar" className="link -my-3 inline-block py-3 text-texto">
          Entrar
        </Link>
      </p>
    </>
  );
}
