import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { usuarioLogado } from "@/lib/auth";
import { adicionarMembro } from "@/lib/assinatura";
import { normalizarCodigo } from "@/lib/familia";
import { Marca } from "@/componentes/Marca";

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
    <main className="mx-auto flex min-h-svh w-full max-w-sm flex-col items-center justify-center gap-4 px-5 text-center">
      <Marca tamanho={56} />
      <p className="text-[17px] font-light">{erro}</p>
      <Link href="/" className="btn-suave w-full">
        Voltar
      </Link>
    </main>
  );
}
