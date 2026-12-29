"use client";

import { useState, ViewTransition } from "react";
import { useParams } from "next/navigation";
import { BotaoVoltar } from "@/componentes/BotaoVoltar";

/**
 * Enquanto o check-in carrega, mostra a foto que a pessoa acabou de tocar: ela
 * já está na tela anterior (feed ou painel) e no cache do navegador. Com o
 * mesmo nome de transição, cresce até o lugar definitivo na hora do toque.
 */
export function EsqueletoDoCheckin() {
  const { id } = useParams<{ id: string }>();
  // Na navegação, a tela anterior ainda está no documento quando esta é montada.
  const [foto] = useState(() => {
    if (typeof document === "undefined") return null;
    const img = document.querySelector<HTMLImageElement>(`[data-foto="${CSS.escape(id)}"] img`);
    if (!img?.complete || !img.naturalWidth) return null;
    return { src: img.currentSrc, proporcao: `${img.naturalWidth} / ${img.naturalHeight}` };
  });

  return (
    <div aria-busy="true" aria-label="Carregando" className="detalhe">
      <div className="detalhe-foto">
        <ViewTransition name={`foto-${id}`} share="foto" default="none">
          <div className="relative overflow-hidden bg-superficie-2 md:rounded-3xl" style={{ aspectRatio: foto?.proporcao ?? "4 / 5" }}>
            {foto && (
              // eslint-disable-next-line @next/next/no-img-element -- mesma URL que já está no cache
              <img src={foto.src} alt="" className="absolute inset-0 size-full object-cover" />
            )}
          </div>
        </ViewTransition>
        <BotaoVoltar href="/" className="btn-flutuante absolute top-[max(1rem,env(safe-area-inset-top))] left-4" />
      </div>
      <div className="detalhe-folha">
        <div className="esqueleto mx-auto h-7 w-56 rounded-full md:mx-0" />
        <div className="mt-8 flex items-center gap-3">
          <div className="esqueleto size-12 rounded-full" />
          <div>
            <div className="esqueleto h-4 w-36 rounded-full" />
            <div className="esqueleto mt-2 h-3.5 w-20 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
