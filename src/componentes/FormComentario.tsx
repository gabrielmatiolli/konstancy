"use client";

import { useActionState, useEffect, useRef } from "react";
import { ArrowUp, Loader2 } from "lucide-react";
import { comentar } from "@/acoes/checkins";
import { estadoInicial } from "@/acoes/estado";
import { semLimpar } from "@/lib/semLimpar";

export function FormComentario({ checkinId }: { checkinId: string }) {
  const [estado, enviar, pendente] = useActionState(comentar, estadoInicial);
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (estado.ok) form.current?.reset();
  }, [estado]);

  return (
    <form ref={form} action={enviar} onSubmit={semLimpar(enviar)} className="space-y-2">
      <input type="hidden" name="checkinId" value={checkinId} />
      <div className="flex items-center gap-2 rounded-full border border-borda-forte bg-superficie py-1 pr-1 pl-5 focus-within:border-texto focus-within:shadow-[inset_0_0_0_1px_var(--texto)]">
        <input
          name="texto"
          required
          maxLength={500}
          placeholder="Escreva um comentário…"
          aria-label="Comentário"
          autoComplete="off"
          enterKeyHint="send"
          className="min-h-11 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-suave"
        />
        <button
          type="submit"
          aria-label="Enviar comentário"
          disabled={pendente}
          className="btn-primario size-11 min-h-0 shrink-0 p-0 active:scale-90"
        >
          {pendente ? (
            <Loader2 className="size-5 animate-spin" aria-hidden />
          ) : (
            <ArrowUp className="size-5" strokeWidth={2.4} aria-hidden />
          )}
        </button>
      </div>
      {estado.erro && (
        <p className="erro" role="alert">
          {estado.erro}
        </p>
      )}
    </form>
  );
}
