import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_DE_SESSAO } from "@/lib/cookieDeSessao";

/**
 * A raiz é a landing para quem não tem sessão, sem trocar o endereço das
 * campanhas. Só olha se o cookie existe (validar é com o app). O app instalado
 * abre em "/?app=1" e segue indo direto para o login.
 */
export function proxy(request: NextRequest) {
  if (request.cookies.has(COOKIE_DE_SESSAO) || request.nextUrl.searchParams.has("app")) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = "/site";
  return NextResponse.rewrite(url);
}

export const config = { matcher: "/" };
