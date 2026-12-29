import Link from "next/link";
import { redirect } from "next/navigation";
import { exigirUsuario } from "@/lib/auth";
import { codigoPendente, mascararEmail } from "@/lib/codigos";
import { confirmarEmail, enviarConfirmacao } from "@/acoes/verificacao";
import { BotaoReenviar } from "@/componentes/BotaoReenviar";
import { CampoCodigo } from "@/componentes/CampoCodigo";
import { Formulario } from "@/componentes/Formulario";
import { Topo } from "@/componentes/Topo";

export const metadata = { title: "Confirmar e-mail" };

/**
 * Confirmação do e-mail por código. Não bloqueia o uso do app ("Fazer
 * depois"), mas sem ela a recuperação de senha pode ir para um e-mail errado.
 * Abrir a página não envia nada: o envio é sempre um toque (ou o cadastro).
 */
export default async function PaginaConfirmarEmail({ searchParams }: PageProps<"/confirmar-email">) {
  const usuario = await exigirUsuario();
  const { depois: bruto } = await searchParams;
  const depois = typeof bruto === "string" && bruto.startsWith("/") && !bruto.startsWith("//") ? bruto : "/";
  if (usuario.emailVerificado) redirect(depois);

  const pendente = await codigoPendente(usuario.id, "CONFIRMAR_EMAIL", usuario.email);

  return (
    <>
      <Topo
        titulo="Confirme seu e-mail"
        subtitulo={
          <>
            {pendente ? "Enviamos um código de 6 números para" : "Vamos enviar um código de 6 números para"}{" "}
            <strong className="font-semibold break-words text-texto">{mascararEmail(usuario.email)}</strong>.
          </>
        }
      />

      {pendente ? (
        <>
          <Formulario acao={confirmarEmail} textoBotao="Confirmar" textoEnviando="Conferindo…" limparNoErro className="space-y-6">
            <input type="hidden" name="depois" value={depois} />
            <CampoCodigo />
          </Formulario>
          <div className="mt-6 text-center">
            <p className="text-suave">Não chegou? Olhe também no spam.</p>
            <BotaoReenviar acao={enviarConfirmacao} esperaInicial={pendente.esperaReenvio} />
          </div>
        </>
      ) : (
        <BotaoReenviar acao={enviarConfirmacao} texto="Enviar código" destaque />
      )}

      <p className="mt-4 border-t border-borda pt-4 text-center">
        <Link href={depois} className="link inline-flex min-h-11 items-center">
          Fazer depois
        </Link>
      </p>
    </>
  );
}
