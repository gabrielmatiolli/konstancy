import Link from "next/link";
import { Camera, Check, Plus } from "lucide-react";
import { resumoDoTreino } from "@/lib/atividades";
import type { CheckinDoCartao } from "@/lib/consultas";

const pilula =
  "mx-auto flex h-[68px] w-full items-center rounded-full bg-superficie shadow-3 transition-[box-shadow,transform] duration-200 ease-suave";

/** O que o check-in pede; no computador, vira um campo de cada. */
const PARTES = [
  { titulo: "Foto", texto: "Tire ou escolha uma" },
  { titulo: "Atividade", texto: "O que você fez" },
  { titulo: "Tempo", texto: "Quanto durou" },
];

/**
 * A ação do dia, no alto do início. Antes do treino, convida; depois, mostra o
 * que a pessoa postou e deixa fazer outro.
 */
export function PilulaDeCheckin({ feito }: { feito?: CheckinDoCartao }) {
  if (feito) {
    return (
      <div className={`${pilula} max-w-[32rem] px-2`}>
        <Link href={`/checkin/${feito.id}`} className="flex h-full min-w-0 flex-1 items-center gap-3 rounded-full">
          <span className="relative shrink-0">
            {/* Miniatura à parte do card do feed: sem o nome da transição, que é de uma foto só por tela. */}
            <span
              className="block size-[52px] rounded-full bg-superficie-2 bg-cover bg-center"
              style={{ backgroundImage: `url(/api/fotos/${feito.id}?v=thumb)` }}
            />
            <span className="absolute -right-0.5 -bottom-0.5 grid size-[22px] place-items-center rounded-full border-2 border-superficie bg-marca text-marca-texto">
              <Check className="size-3" strokeWidth={4} aria-hidden />
            </span>
          </span>
          <span className="min-w-0">
            <span className="block truncate font-semibold">Check-in de hoje feito</span>
            <span className="block truncate text-sm text-suave">{resumoDoTreino(feito) ?? "Toque para ver"}</span>
          </span>
        </Link>
        <Link href="/checkin/novo" aria-label="Fazer outro check-in" className="btn-icone size-[52px] bg-superficie-2 hover:bg-superficie-3">
          <Plus className="size-6" aria-hidden />
        </Link>
      </div>
    );
  }

  return (
    <Link href="/checkin/novo" className={`${pilula} max-w-[54rem] pr-2 pl-7 hover:shadow-2 active:scale-[0.99] md:pl-2`}>
      <span className="min-w-0 flex-1 md:hidden">
        <span className="block font-semibold">Fazer check-in</span>
        <span className="block truncate text-sm text-suave">Foto, atividade e tempo</span>
      </span>
      <span className="hidden min-w-0 flex-1 grid-cols-3 divide-x divide-borda md:grid" aria-hidden>
        {PARTES.map(({ titulo, texto }) => (
          <span key={titulo} className="px-6">
            <span className="block text-[13px] font-semibold">{titulo}</span>
            <span className="block truncate text-[15px] text-suave">{texto}</span>
          </span>
        ))}
      </span>
      <span className="btn-primario size-[52px] min-h-0 shrink-0 p-0 md:w-auto md:px-6">
        <Camera className="size-6 md:size-5" strokeWidth={2} aria-hidden />
        <span className="hidden md:inline">Fazer check-in</span>
      </span>
    </Link>
  );
}
