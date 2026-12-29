"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Camera, House, LayoutGrid, Plus, Trophy } from "lucide-react";
import { Avatar } from "@/componentes/Avatar";
import { Marca } from "@/componentes/Marca";
import type { Pessoa } from "@/lib/pessoa";

const inicio = { href: "/", rotulo: "Início", Icone: House };
const painel = { href: "/painel", rotulo: "Painel", Icone: LayoutGrid };
const desafios = { href: "/desafios", rotulo: "Desafios", Icone: Trophy };

/** Telas que se abrem a partir do Perfil acendem o Perfil. */
const DO_PERFIL = ["/perfil", "/familia", "/assinatura"];

function estaEm(caminho: string, href: string) {
  if (href === "/") return caminho === "/";
  if (href === "/perfil") return DO_PERFIL.some((p) => caminho.startsWith(p));
  return caminho.startsWith(href);
}

/** O check-in é uma tela cheia, com o próprio botão de fechar: sem navegação em volta. */
const semNavegacao = (caminho: string) => caminho === "/checkin/novo";

/** Tablet e computador: marca, abas no centro e, à direita, o check-in e o perfil. */
export function NavTopo({ usuario }: { usuario: Pessoa }) {
  const caminho = usePathname();
  if (semNavegacao(caminho)) return null;

  return (
    <header
      style={{ viewTransitionName: "nav-topo" }}
      className="sticky top-0 z-40 hidden border-b border-borda bg-fundo md:block"
    >
      <div className="mx-auto grid h-20 max-w-[75rem] grid-cols-[1fr_auto_1fr] items-center gap-6 px-10">
        <Link href="/" className="justify-self-start rounded-lg" aria-label="Konstancy, início">
          <Marca />
        </Link>
        <nav aria-label="Navegação principal" className="flex h-full gap-1">
          {[inicio, painel, desafios].map(({ href, rotulo }) => {
            const atual = estaEm(caminho, href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={atual ? "page" : undefined}
                className={`relative flex items-center px-4 text-[15px] transition-colors after:absolute after:inset-x-4 after:bottom-0 after:h-[3px] after:rounded-t-full ${
                  atual ? "font-semibold after:bg-texto" : "font-medium text-suave hover:text-texto"
                }`}
              >
                {rotulo}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-4 justify-self-end">
          {/* No início, o check-in já é a pílula do alto da tela. */}
          {caminho !== "/" && (
            <Link href="/checkin/novo" className="btn-primario min-h-11 px-5 text-[15px] whitespace-nowrap">
              <Camera className="size-5" aria-hidden /> Fazer check-in
            </Link>
          )}
          <Link
            href="/perfil"
            aria-label="Perfil"
            aria-current={estaEm(caminho, "/perfil") ? "page" : undefined}
            className="flex rounded-full transition-shadow hover:shadow-2 aria-[current=page]:ring-2 aria-[current=page]:ring-texto aria-[current=page]:ring-offset-2 aria-[current=page]:ring-offset-fundo"
          >
            <Avatar usuario={usuario} tamanho={44} />
          </Link>
        </div>
      </div>
    </header>
  );
}

/**
 * Celular: barra fixa embaixo, ao alcance do polegar. Fundo sólido de propósito:
 * backdrop-filter (vidro fosco) pesa na rolagem de Android de entrada.
 */
export function NavInferior({ usuario }: { usuario: Pessoa }) {
  const caminho = usePathname();
  if (semNavegacao(caminho)) return null;

  const aba = "flex min-h-12 flex-1 flex-col items-center justify-center gap-1 text-[11px] transition-colors";
  const cor = (atual: boolean) => (atual ? "font-semibold text-marca-forte" : "font-medium text-suave");
  const link = ({ href, rotulo, Icone }: typeof inicio) => {
    const atual = estaEm(caminho, href);
    return (
      <Link key={href} href={href} aria-current={atual ? "page" : undefined} className={`${aba} ${cor(atual)}`}>
        <Icone className="size-6" strokeWidth={atual ? 2.1 : 1.7} aria-hidden />
        {rotulo}
      </Link>
    );
  };
  const noPerfil = estaEm(caminho, "/perfil");

  return (
    <nav
      aria-label="Navegação principal"
      style={{ viewTransitionName: "nav-inferior" }}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-borda bg-fundo pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <div className="mx-auto flex h-(--altura-nav) max-w-lg items-center px-1">
        {link(inicio)}
        {link(painel)}
        <span className="flex flex-1 justify-center">
          <Link
            href="/checkin/novo"
            aria-label="Fazer check-in"
            className="btn-primario grid size-[52px] min-h-0 place-items-center p-0 active:scale-90"
          >
            <Plus className="size-6" strokeWidth={2.4} aria-hidden />
          </Link>
        </span>
        {link(desafios)}
        <Link href="/perfil" aria-current={noPerfil ? "page" : undefined} className={`${aba} ${cor(noPerfil)}`}>
          <span className={`flex rounded-full ${noPerfil ? "ring-2 ring-marca-forte ring-offset-1 ring-offset-fundo" : ""}`}>
            <Avatar usuario={usuario} tamanho={24} />
          </span>
          Perfil
        </Link>
      </div>
    </nav>
  );
}
