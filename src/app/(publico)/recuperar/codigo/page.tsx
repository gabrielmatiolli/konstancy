import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { lerRecuperacao } from "@/lib/auth";
import { codigoPendente, mascararEmail } from "@/lib/codigos";
import { conferirCodigoDeRecuperacao, reenviarRecuperacao } from "@/acoes/verificacao";
import { BotaoReenviar } from "@/componentes/BotaoReenviar";
import { CampoCodigo } from "@/componentes/CampoCodigo";
import { Formulario } from "@/componentes/Formulario";
import { Topo } from "@/componentes/Topo";

export const metadata = { title: "Recuperar senha" };

export default async function PaginaCodigoDeRecuperacao() {
  const processo = await lerRecuperacao();
  if (!processo) redirect("/recuperar");
  if (processo.verificado) redirect("/recuperar/nova-senha");

  const usuario = await prisma.usuario.findUnique({ where: { id: processo.usuarioId }, select: { email: true } });
  if (!usuario) redirect("/recuperar");
  const pendente = await codigoPendente(processo.usuarioId, "RECUPERAR_SENHA", usuario.email);

  return (
    <>
      <Topo
        titulo="Digite o código"
        subtitulo={
          <>
            Enviamos 6 números para <strong className="font-semibold break-words text-texto">{mascararEmail(usuario.email)}</strong>.
          </>
        }
      />
      <Formulario acao={conferirCodigoDeRecuperacao} textoBotao="Continuar" textoEnviando="Conferindo…" limparNoErro className="space-y-6">
        <CampoCodigo />
      </Formulario>
      <div className="mt-6 text-center">
        <p className="text-suave">Não chegou? Olhe também no spam.</p>
        <BotaoReenviar acao={reenviarRecuperacao} esperaInicial={pendente?.esperaReenvio ?? 0} />
      </div>
      <p className="mt-4 border-t border-borda pt-4 text-center">
        <Link href="/entrar" className="link inline-flex min-h-11 items-center">
          Voltar para o login
        </Link>
      </p>
    </>
  );
}
