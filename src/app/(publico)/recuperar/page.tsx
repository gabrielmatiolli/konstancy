import Link from "next/link";
import { pedirRecuperacao } from "@/acoes/verificacao";
import { Campo } from "@/componentes/Campo";
import { Formulario } from "@/componentes/Formulario";
import { Topo } from "@/componentes/Topo";

export const metadata = { title: "Recuperar senha" };

export default function PaginaRecuperar() {
  return (
    <>
      <Topo titulo="Esqueceu a senha?" subtitulo="Mandamos um código para o e-mail da sua conta." />
      <Formulario acao={pedirRecuperacao} textoBotao="Enviar código" textoEnviando="Enviando…">
        <Campo
          rotulo="E-mail ou celular da conta"
          name="identificador"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          required
        />
      </Formulario>
      <p className="mt-3 text-center">
        <Link href="/entrar" className="link inline-flex min-h-11 items-center">
          Voltar para o login
        </Link>
      </p>
    </>
  );
}
