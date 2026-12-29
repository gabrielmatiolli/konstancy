"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/** Fila que rola de lado: no celular com o dedo; no computador, também pelas setas ao lado do título. */
export function Carrossel({
  titulo,
  detalhe,
  children,
  className = "",
}: {
  titulo: React.ReactNode;
  detalhe?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  const trilho = useRef<HTMLDivElement>(null);
  const [pontas, setPontas] = useState({ inicio: true, fim: true });

  useEffect(() => {
    const el = trilho.current;
    if (!el) return;
    function medir() {
      const inicio = el!.scrollLeft < 8;
      const fim = el!.scrollLeft + el!.clientWidth > el!.scrollWidth - 8;
      setPontas((p) => (p.inicio === inicio && p.fim === fim ? p : { inicio, fim }));
    }
    medir();
    const tamanho = new ResizeObserver(medir);
    tamanho.observe(el);
    el.addEventListener("scroll", medir, { passive: true });
    // Com `leve`, a fileira só ganha largura quando chega perto da tela.
    el.addEventListener("contentvisibilityautostatechange", medir);
    return () => {
      tamanho.disconnect();
      el.removeEventListener("scroll", medir);
      el.removeEventListener("contentvisibilityautostatechange", medir);
    };
  }, []);

  const rolar = (sentido: 1 | -1) =>
    trilho.current?.scrollBy({ left: sentido * trilho.current.clientWidth * 0.8 });

  return (
    <section>
      <div className="mb-4 flex min-h-9 items-center gap-3">
        <div className="min-w-0 flex-1">
          <h2 className="subtitulo first-letter:uppercase">{titulo}</h2>
          {detalhe && <p className="mt-0.5 text-[15px] text-suave">{detalhe}</p>}
        </div>
        {!(pontas.inicio && pontas.fim) && (
          <div className="hidden gap-2 md:flex">
            <button type="button" aria-label="Anteriores" disabled={pontas.inicio} onClick={() => rolar(-1)} className={seta}>
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            <button type="button" aria-label="Próximos" disabled={pontas.fim} onClick={() => rolar(1)} className={seta}>
              <ChevronRight className="size-5" aria-hidden />
            </button>
          </div>
        )}
      </div>
      <div
        ref={trilho}
        // Pelo teclado, traz para a tela o card que estava só espiando na borda.
        onFocus={(e) => {
          if (e.target.matches(":focus-visible")) e.target.scrollIntoView({ block: "nearest", inline: "nearest" });
        }}
        className={`trilho -my-1.5 scroll-smooth ${className}`}
      >
        {children}
      </div>
    </section>
  );
}

const seta = "btn-icone size-9 bg-superficie-2 hover:bg-superficie-3 disabled:opacity-40";
