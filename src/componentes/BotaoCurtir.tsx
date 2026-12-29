"use client";

import { useOptimistic, useState, useTransition } from "react";
import { Heart } from "lucide-react";
import { alternarCurtida } from "@/acoes/checkins";

/**
 * Coração sobre a foto. Otimista: muda no toque, sem esperar a rede (lenta no
 * 4G fraco). A área de toque passa do desenho, para acertar com o polegar.
 */
export function BotaoCurtir({ checkinId, curtido, total }: { checkinId: string; curtido: boolean; total: number }) {
  const [estado, aplicar] = useOptimistic({ curtido, total }, (atual) => ({
    curtido: !atual.curtido,
    total: atual.total + (atual.curtido ? -1 : 1),
  }));
  const [, iniciar] = useTransition();
  const [tocado, setTocado] = useState(false); // sem isto, as já curtidas pulsariam ao abrir a tela

  return (
    <button
      type="button"
      aria-pressed={estado.curtido}
      aria-label={`Curtir${estado.total > 0 ? `, ${estado.total} curtida${estado.total === 1 ? "" : "s"}` : ""}`}
      onClick={() => {
        setTocado(true);
        iniciar(async () => {
          aplicar(null);
          await alternarCurtida(checkinId);
        });
      }}
      className="relative flex h-9 min-w-9 items-center justify-center gap-1.5 rounded-full bg-white/95 px-2.5 text-[15px] font-semibold text-tinta transition-transform duration-150 after:absolute after:-inset-2 after:rounded-full hover:scale-105 active:scale-90"
    >
      <Heart
        aria-hidden
        strokeWidth={2}
        className={`size-[18px] ${estado.curtido ? `fill-curtida text-curtida ${tocado ? "pulsar" : ""}` : ""}`}
      />
      {estado.total > 0 && <span className="tabular-nums">{estado.total}</span>}
    </button>
  );
}
