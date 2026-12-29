"use client";

import { useRef, useState } from "react";
import { Check, Share2 } from "lucide-react";

/**
 * Copia texto mesmo sem a Clipboard API — ela (e o navigator.share) só existe
 * em conexão segura; aberto por http://IP-da-rede no celular, não está lá.
 */
async function copiar(texto: string) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(texto);
      return true;
    } catch {
      // permissão negada — tenta o caminho antigo
    }
  }
  const area = document.createElement("textarea");
  area.value = texto;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  area.setSelectionRange(0, texto.length); // iOS ignora select() sozinho
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  area.remove();
  return ok;
}

export function CompartilharConvite({
  codigo,
  familia,
  className = "btn-primario",
}: {
  codigo: string;
  familia: string;
  /** Aparência do botão: discreto quando a família já está cheia. */
  className?: string;
}) {
  const [estado, setEstado] = useState<"parado" | "copiado" | "manual">("parado");
  const [linkManual, setLinkManual] = useState("");
  const campo = useRef<HTMLInputElement>(null);

  async function compartilhar() {
    const url = `${location.origin}/convite/${codigo}`;
    const texto = `Entra na ${familia} no Konstancy pra gente treinar junto! 💪`;

    if (navigator.share) {
      try {
        await navigator.share({ title: "Konstancy", text: texto, url });
        return;
      } catch (erro) {
        // Fechar a folha de compartilhamento não é erro.
        if (erro instanceof DOMException && erro.name === "AbortError") return;
      }
    }

    if (await copiar(`${texto} ${url}`)) {
      setEstado("copiado");
      setTimeout(() => setEstado("parado"), 2000);
    } else {
      // Último recurso: mostra o link selecionado para copiar à mão.
      setLinkManual(url);
      setEstado("manual");
      requestAnimationFrame(() => campo.current?.select());
    }
  }

  return (
    <div className="space-y-4">
      {/* Bilhete com o picote: também se dita por telefone, por isso o código é o maior texto da tela. */}
      <div className="relative rounded-cartao bg-marca-suave px-4 pt-5 pb-4 text-center text-marca-forte">
        <p className="text-sm font-medium">Código da família</p>
        <p translate="no" className="mt-1 pl-[0.18em] text-[40px] leading-12 font-bold tracking-[0.18em] select-all">
          {codigo}
        </p>
        <span className="absolute top-1/2 -left-2.5 size-5 -translate-y-1/2 rounded-full bg-superficie" aria-hidden />
        <span className="absolute top-1/2 -right-2.5 size-5 -translate-y-1/2 rounded-full bg-superficie" aria-hidden />
      </div>
      <button type="button" className={`${className} w-full`} onClick={compartilhar}>
        {estado === "copiado" ? (
          <>
            <Check className="size-5" strokeWidth={2.4} aria-hidden /> Link copiado!
          </>
        ) : (
          <>
            <Share2 className="size-5" aria-hidden /> Enviar convite
          </>
        )}
      </button>
      {estado === "manual" && (
        <div className="space-y-2">
          <p className="text-sm text-suave">Não deu para copiar automaticamente. Segure o link abaixo e copie:</p>
          <div className="campo">
            <input
              ref={campo}
              id="link-do-convite"
              readOnly
              value={linkManual}
              onFocus={(e) => e.currentTarget.select()}
              className="text-sm"
            />
            <label htmlFor="link-do-convite">Link do convite</label>
          </div>
        </div>
      )}
    </div>
  );
}
