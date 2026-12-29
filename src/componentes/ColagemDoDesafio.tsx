import { Trophy } from "lucide-react";
import { ImagemDoCheckin } from "@/componentes/FotoCheckin";
import { Louro } from "@/componentes/Louro";

/** Uma foto grande e duas menores: os treinos que já contaram para o desafio. */
export function ColagemDoDesafio({
  fotos,
  sizes,
  prioridade,
  className,
}: {
  fotos: { id: string; usuario: { nome: string } }[];
  sizes: string;
  prioridade?: boolean;
  className: string;
}) {
  if (fotos.length === 0) {
    return (
      <div className={`grid place-items-center bg-marca-suave text-marca-forte ${className}`}>
        <Louro altura={72}>
          <Trophy className="size-9" strokeWidth={1.7} aria-hidden />
        </Louro>
      </div>
    );
  }
  const [grade, primeira] = { 1: ["", ""], 2: ["grid-cols-2", ""] }[fotos.length] ?? ["grid-cols-[2fr_1fr] grid-rows-2", "row-span-2"];
  return (
    <div className={`grid gap-1 overflow-hidden ${grade} ${className}`}>
      {fotos.slice(0, 3).map((c, i) => (
        <ImagemDoCheckin
          key={c.id}
          checkin={c}
          versao={i === 0 ? "media" : "thumb"}
          sizes={sizes}
          prioridade={prioridade}
          className={i === 0 ? primeira : ""}
        />
      ))}
    </div>
  );
}
