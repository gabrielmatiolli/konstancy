"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

/**
 * Volta para onde a pessoa estava (o mesmo ponto do feed ou do painel). Aberta
 * direto, por uma notificação, não há para onde voltar: segue o link.
 */
export function BotaoVoltar({ href, className }: { href: string; className: string }) {
  const router = useRouter();
  return (
    <Link
      href={href}
      aria-label="Voltar"
      className={className}
      onClick={(evento) => {
        // Navigation API: só enxerga o histórico do próprio app. Sem ela, vale o link.
        const { navigation } = window as { navigation?: { canGoBack: boolean } };
        if (!navigation?.canGoBack) return;
        evento.preventDefault();
        router.back();
      }}
    >
      <ArrowLeft className="size-5" strokeWidth={2.2} aria-hidden />
    </Link>
  );
}
