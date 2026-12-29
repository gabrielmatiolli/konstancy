import Link from "next/link";
import { Lock } from "lucide-react";
import { Avatar } from "@/componentes/Avatar";
import { FotoCheckin } from "@/componentes/FotoCheckin";
import { partesDoTreino } from "@/lib/atividades";
import { tempoRelativo } from "@/lib/datas";
import type { CheckinDoCartao } from "@/lib/consultas";

/** Grade do mosaico por quantidade de fotos; a primeira é a maior quando sobra espaço. */
const FORMATOS: Record<number, { grade: string; primeira: string }> = {
  1: { grade: "aspect-4/3 md:aspect-2/1", primeira: "" },
  2: { grade: "aspect-4/3 grid-cols-2 md:aspect-2/1", primeira: "" },
  3: { grade: "aspect-square grid-cols-2 grid-rows-2 md:aspect-2/1", primeira: "row-span-2" },
  4: { grade: "aspect-square grid-cols-2 grid-rows-2 md:aspect-3/2", primeira: "" },
  5: {
    grade: "aspect-4/5 grid-cols-2 grid-rows-[2fr_1fr_1fr] md:aspect-2/1 md:grid-cols-4 md:grid-rows-2",
    primeira: "col-span-2 md:row-span-2",
  },
};

/**
 * Surpresa do dia: enquanto a pessoa não posta, as fotos de hoje aparecem num
 * mosaico só, borradas, mostrando quem treinou e o quê. O mosaico inteiro leva
 * ao check-in, que é o que revela tudo.
 */
export function SurpresaDoDia({ checkins }: { checkins: CheckinDoCartao[] }) {
  const visiveis = checkins.slice(0, 5);
  const resto = checkins.length - visiveis.length;
  const { grade, primeira } = FORMATOS[visiveis.length];

  return (
    <Link href="/checkin/novo" className={`group relative grid gap-1.5 overflow-hidden rounded-3xl ${grade}`}>
      {visiveis.map((c, i) => {
        const [principal = tempoRelativo(c.criadoEm), tempo] = partesDoTreino(c);
        return (
          <span key={c.id} className={`relative block ${i === 0 ? primeira : ""}`}>
            <FotoCheckin checkin={{ id: c.id }} versao="borrada" sizes="50vw" prioridade={i === 0} className="size-full" />
            <span className="absolute inset-x-0 top-0 flex items-center gap-2 bg-linear-to-b from-black/65 to-transparent p-2.5 pb-10 text-white">
              <Avatar usuario={c.usuario} tamanho={28} />
              <span className="min-w-0 text-[13px] leading-4">
                <span className="block truncate font-semibold">{c.usuario.nome.split(" ")[0]}</span>
                {/* Sem lugar para o tempo, ele cai na linha de baixo, que fica escondida: melhor que "45 …". */}
                <span className="flex h-4 flex-wrap gap-x-1 overflow-hidden">
                  <span className="max-w-full truncate">{principal}</span>
                  {tempo && <span>· {tempo}</span>}
                </span>
              </span>
            </span>
            {i === visiveis.length - 1 && resto > 0 && <span className="pilula absolute right-3 bottom-3">+{resto}</span>}
          </span>
        );
      })}
      <span className="absolute inset-x-0 bottom-5 flex justify-center">
        <span className="flex h-12 items-center gap-2 rounded-full bg-white px-5 font-semibold text-tinta shadow-3 transition-transform duration-200 ease-suave group-hover:scale-[1.03] group-active:scale-95">
          <Lock className="size-[18px]" strokeWidth={2.2} aria-hidden /> Poste a sua para ver
        </span>
      </span>
    </Link>
  );
}
