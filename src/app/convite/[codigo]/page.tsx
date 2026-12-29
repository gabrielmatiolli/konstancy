import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { usuarioLogado } from "@/lib/auth";
import { adicionarMembro } from "@/lib/assinatura";
import { normalizarCodigo } from "@/lib/familia";
import { Simbolo } from "@/componentes/Marca";

/**
 * Link de convite compartilhado no WhatsApp. Logado: entra na família na hora.
 * Deslogado: vai para o cadastro com o código preenchido.
 */
export default async function PaginaConvite({ params }: PageProps<"/convite/[codigo]">) {
  const codigo = normalizarCodigo((await params).codigo);
  const familia = await prisma.familia.findUnique({ where: { codigoConvite: codigo }, select: { id: true } });
  if (!familia) notFound();

  const usuario = await usuarioLogado();
  if (!usuario) redirect(`/cadastro?codigo=${codigo}`);

  const erro = await adicionarMembro(usuario.id, familia.id);
  if (!erro) {
    await prisma.usuario.update({ where: { id: usuario.id }, data: { familiaAtivaId: familia.id } });
    redirect("/");
  }

  return (
    <main className="mx-auto flex min-h-svh w-full max-w-md flex-col items-center justify-center px-5 text-center">
      <Simbolo altura={56} />
      <h1 className="titulo-pagina mt-6">Não deu para entrar na família</h1>
      <p className="mt-2 text-pretty text-suave">{erro}</p>
      <Link href="/" className="btn-primario mt-8 w-full max-w-xs">
        Voltar
      </Link>
    </main>
  );
}
