"use client";

import { useId, useRef, useTransition } from "react";

/**
 * Botão que confirma numa folha que sobe de baixo antes de chamar a Server
 * Action. Substitui o confirm() nativo, que no Android aparece como
 * "localhost diz…" e muda de cara em cada navegador.
 */
export function BotaoConfirmar({
  acao,
  pergunta,
  detalhe,
  textoConfirmar = "Confirmar",
  perigo = true,
  children,
  rotulo,
  className = "btn-perigo",
}: {
  acao: () => Promise<unknown>;
  pergunta: string;
  detalhe?: string;
  textoConfirmar?: string;
  perigo?: boolean;
  children: React.ReactNode;
  /** Nome do botão para leitores de tela, quando ele só tem ícone. */
  rotulo?: string;
  className?: string;
}) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const [pendente, iniciar] = useTransition();
  const id = useId();

  return (
    <>
      <button type="button" className={className} aria-label={rotulo} disabled={pendente} onClick={() => dialogo.current?.showModal()}>
        {children}
      </button>
      <dialog
        ref={dialogo}
        aria-labelledby={id}
        // Toque fora da folha fecha.
        onClick={(e) => e.target === e.currentTarget && dialogo.current?.close()}
        className="folha-modal m-0 mt-auto w-full max-w-none overscroll-contain rounded-t-folha bg-superficie text-texto shadow-3 sm:m-auto sm:max-w-md sm:rounded-folha"
      >
        <div className="px-6 pt-8 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-center sm:p-8">
          <p id={id} className="text-[22px] leading-7 font-semibold tracking-[-0.015em] text-balance wrap-anywhere">
            {pergunta}
          </p>
          {detalhe && <p className="mx-auto mt-2 max-w-sm text-pretty text-suave">{detalhe}</p>}
          <div className="mt-7 grid grid-cols-2 gap-3">
            <button type="button" className="btn-suave px-3" onClick={() => dialogo.current?.close()}>
              Cancelar
            </button>
            <button
              type="button"
              className={`${perigo ? "btn-perigo" : "btn-primario"} px-3`}
              disabled={pendente}
              onClick={() =>
                iniciar(async () => {
                  await acao();
                  dialogo.current?.close();
                })
              }
            >
              {pendente ? "Aguarde…" : textoConfirmar}
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
