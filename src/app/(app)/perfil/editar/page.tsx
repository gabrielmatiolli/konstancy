import Link from "next/link";
import { CircleCheck, MailWarning } from "lucide-react";
import { exigirUsuario } from "@/lib/auth";
import { formatarTelefone } from "@/lib/telefone";
import { atualizarPerfil } from "@/acoes/perfil";
import { Campo } from "@/componentes/Campo";
import { EditorDeFoto } from "@/componentes/EditorDeFoto";
import { Formulario } from "@/componentes/Formulario";
import { Topo } from "@/componentes/Topo";

export const metadata = { title: "Editar perfil" };

export default async function PaginaEditarPerfil() {
  const usuario = await exigirUsuario();

  return (
    <div className="coluna">
      <Topo voltar="/perfil" titulo="Editar perfil" />

      <EditorDeFoto pessoa={usuario} />

      <div className="mt-8">
        <Formulario acao={atualizarPerfil} textoBotao="Salvar" textoEnviando="Salvando…" mensagemOk="Perfil salvo!" className="space-y-6">
          <Campo rotulo="Nome" name="nome" defaultValue={usuario.nome} autoComplete="name" required maxLength={80} />

          <div>
            <Campo
              rotulo="E-mail"
              name="email"
              type="email"
              defaultValue={usuario.email}
              autoComplete="email"
              spellCheck={false}
              required
              aria-describedby="sobre-email"
            />
            {usuario.emailVerificado ? (
              <p className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-marca-forte">
                <CircleCheck className="size-[18px]" aria-hidden /> Confirmado
              </p>
            ) : (
              <p className="mt-2 flex items-center gap-1.5 text-sm text-perigo">
                <MailWarning className="size-[18px]" aria-hidden />
                <span>
                  Ainda não confirmado.{" "}
                  <Link href="/confirmar-email?depois=/perfil/editar" className="link -my-3 inline-block py-3">
                    Confirmar agora
                  </Link>
                </span>
              </p>
            )}
            <p id="sobre-email" className="mt-1 text-sm text-suave">
              Se trocar, enviamos um código para o e-mail novo.
            </p>
          </div>

          <div>
            <Campo
              rotulo="Celular"
              name="telefone"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              placeholder="(11) 98765-4321"
              defaultValue={usuario.telefone ? formatarTelefone(usuario.telefone) : ""}
              aria-describedby="sobre-telefone"
            />
            <p id="sobre-telefone" className="dica">
              Serve para entrar no lugar do e-mail. Deixe vazio para remover.
            </p>
          </div>
        </Formulario>
      </div>
    </div>
  );
}
