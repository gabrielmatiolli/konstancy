"use client";

import { useActionState, useEffect, useRef, type ReactNode } from "react";
import { Check, Loader2 } from "lucide-react";
import { estadoInicial, type EstadoDoForm } from "@/acoes/estado";
import { semLimpar } from "@/lib/semLimpar";

/**
 * Form ligado a uma Server Action com useActionState: mostra o erro devolvido,
 * guarda o que já foi digitado e desabilita o botão enquanto envia.
 */
export function Formulario({
  acao,
  children,
  textoBotao,
  textoEnviando = "Enviando…",
  mensagemOk,
  limparNoErro = false,
  className = "space-y-4",
}: {
  acao: (estado: EstadoDoForm, form: FormData) => Promise<EstadoDoForm>;
  children: ReactNode;
  textoBotao: string;
  textoEnviando?: string;
  mensagemOk?: string;
  /** Para o código de 6 números: mais fácil digitar de novo do que apagar. */
  limparNoErro?: boolean;
  className?: string;
}) {
  const [estado, enviar, pendente] = useActionState(acao, estadoInicial);
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (estado.ok) form.current?.reset(); // volta aos valores salvos e esvazia as senhas
  }, [estado]);

  return (
    <form ref={form} action={enviar} onSubmit={limparNoErro ? undefined : semLimpar(enviar)} className={className}>
      {children}
      {estado.erro && (
        <p className="erro" role="alert">
          {estado.erro}
        </p>
      )}
      {estado.ok && mensagemOk && !pendente && (
        <p className="flex items-center justify-center gap-2 font-semibold text-marca-forte" role="status">
          <Check className="size-5" strokeWidth={2.4} aria-hidden /> {mensagemOk}
        </p>
      )}
      <button type="submit" className="btn-primario w-full" disabled={pendente}>
        {pendente ? (
          <>
            <Loader2 className="size-5 animate-spin" aria-hidden /> {textoEnviando}
          </>
        ) : (
          textoBotao
        )}
      </button>
    </form>
  );
}
