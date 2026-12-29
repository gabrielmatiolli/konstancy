import type { LucideIcon } from "lucide-react";
import { IconeAtividade } from "@/componentes/IconeAtividade";

/** Estado vazio: três porta-retratos à espera das fotos, uma frase e o próximo passo. */
export function Vazio({ icone: Icone, titulo, texto, children }: {
  icone: LucideIcon;
  titulo: string;
  texto?: string;
  children?: React.ReactNode;
}) {
  const quadro = "absolute grid place-items-center rounded-3xl border border-borda bg-superficie";
  return (
    <div className="flex flex-col items-center px-2 py-10 text-center">
      <div className="relative mb-7 h-32 w-60" aria-hidden>
        <span className={`${quadro} top-5 left-1 h-26 w-22 -rotate-8 text-suave`}>
          <IconeAtividade atividade="Corrida" className="size-8" />
        </span>
        <span className={`${quadro} top-5 right-1 h-26 w-22 rotate-8 text-suave`}>
          <IconeAtividade atividade="Bike" className="size-8" />
        </span>
        <span className={`${quadro} top-0 left-1/2 h-32 w-26 -translate-x-1/2 text-marca-forte shadow-2`}>
          <Icone className="size-9" strokeWidth={1.7} />
        </span>
      </div>
      <p className="subtitulo text-balance">{titulo}</p>
      {texto && <p className="mt-2 max-w-sm text-pretty text-suave">{texto}</p>}
      {children && <div className="mt-6 w-full max-w-xs">{children}</div>}
    </div>
  );
}
