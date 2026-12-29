import Link from "next/link";
import { redirect } from "next/navigation";
import { entrar } from "@/acoes/auth";
import { usuarioLogado } from "@/lib/auth";
import { Campo } from "@/componentes/Campo";
import { CampoSenha } from "@/componentes/CampoSenha";
import { Formulario } from "@/componentes/Formulario";
import { Topo } from "@/componentes/Topo";

export const metadata = { title: "Entrar" };

export default async function PaginaEntrar({ searchParams }: PageProps<"/entrar">) {
  if (await usuarioLogado()) redirect("/");
  const { de } = await searchParams;

  return (
    <>
      <Topo titulo="Entre na sua conta" />
      <Formulario acao={entrar} textoBotao="Entrar" textoEnviando="Entrando…">
        <input type="hidden" name="de" value={typeof de === "string" ? de : ""} />
        <div className="grupo-de-campos">
          <Campo
            rotulo="E-mail ou celular"
            name="identificador"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="voce@email.com ou (11) 98765-4321"
            required
          />
          <CampoSenha />
        </div>
      </Formulario>
      <p className="mt-3 text-center">
        <Link href="/recuperar" className="link inline-flex min-h-11 items-center">
          Esqueci a senha
        </Link>
      </p>
      <p className="mt-6 border-t border-borda pt-6 text-center text-suave">
        Primeira vez?{" "}
        <Link href="/cadastro" className="link -my-3 inline-block py-3 text-texto">
          Criar conta
        </Link>
      </p>
    </>
  );
}
