import { redirect } from "next/navigation";
import { lerRecuperacao } from "@/lib/auth";
import { redefinirSenha } from "@/acoes/verificacao";
import { CampoSenha } from "@/componentes/CampoSenha";
import { Formulario } from "@/componentes/Formulario";
import { Topo } from "@/componentes/Topo";

export const metadata = { title: "Nova senha" };

export default async function PaginaNovaSenha() {
  const processo = await lerRecuperacao();
  if (!processo?.verificado) redirect("/recuperar");

  return (
    <>
      <Topo titulo="Crie uma senha nova" subtitulo="Os outros aparelhos conectados vão precisar entrar de novo." />
      <Formulario acao={redefinirSenha} textoBotao="Salvar e entrar" textoEnviando="Salvando…" className="space-y-6">
        <div>
          <CampoSenha rotulo="Senha nova" nova autoFocus />
          <p className="dica">Pelo menos 6 caracteres.</p>
        </div>
      </Formulario>
    </>
  );
}
