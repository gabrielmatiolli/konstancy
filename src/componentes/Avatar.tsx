import { Check } from "lucide-react";

// Cor estável por pessoa, derivada do id. Tons sóbrios, de mesma luminosidade,
// que convivem com o verde da marca sem competir com ele.
const CORES = ["#2f6f5e", "#3e5c7a", "#6a4c7d", "#8a5a44", "#5b6b3a", "#3c6e88", "#7a4e5e", "#4e5d6c"];

function corDe(id: string) {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return CORES[h % CORES.length];
}

export function Avatar({
  usuario,
  tamanho = 36,
  marcado = false,
}: {
  /** Sem `avatarVersao` (ou 0), mostra a inicial colorida. */
  usuario: { id: string; nome: string; avatarVersao?: number };
  tamanho?: number;
  /** Fez check-in hoje: anel e selo verdes. */
  marcado?: boolean;
}) {
  return (
    <span className="relative inline-block shrink-0" style={{ width: tamanho, height: tamanho }}>
      <span
        title={usuario.nome}
        className={`grid size-full place-items-center rounded-full font-semibold text-white ${
          marcado ? "ring-[2.5px] ring-marca-viva ring-offset-[2.5px] ring-offset-fundo" : ""
        }`}
        style={{ background: corDe(usuario.id), fontSize: tamanho * 0.42 }}
      >
        {usuario.avatarVersao ? (
          // A versão na URL troca a cada foto nova: o cache longo nunca mostra a antiga.
          // eslint-disable-next-line @next/next/no-img-element -- 256px já otimizada no servidor
          <img
            src={`/api/avatar/${usuario.id}?v=${usuario.avatarVersao}`}
            alt=""
            width={tamanho}
            height={tamanho}
            loading="lazy"
            decoding="async"
            className="size-full rounded-full object-cover"
          />
        ) : (
          usuario.nome.trim().charAt(0).toUpperCase()
        )}
      </span>
      {marcado && (
        <span className="absolute -right-1 -bottom-1 grid size-[22px] place-items-center rounded-full border-2 border-fundo bg-marca text-marca-texto">
          <Check className="size-3" strokeWidth={4} aria-hidden />
        </span>
      )}
    </span>
  );
}

/** Fila de rostos sobrepostos: quem participa. Depois de `maximo`, vira "+3". */
export function PilhaDeAvatares({
  pessoas,
  maximo = 5,
  tamanho = 32,
}: {
  pessoas: { id: string; nome: string; avatarVersao?: number }[];
  maximo?: number;
  tamanho?: number;
}) {
  const visiveis = pessoas.length > maximo ? pessoas.slice(0, maximo - 1) : pessoas;
  const resto = pessoas.length - visiveis.length;
  return (
    <span className="flex items-center">
      {visiveis.map((p) => (
        <span key={p.id} className="-ml-2 rounded-full border-2 border-superficie first:ml-0">
          <Avatar usuario={p} tamanho={tamanho} />
        </span>
      ))}
      {resto > 0 && (
        <span
          className="-ml-2 grid place-items-center rounded-full border-2 border-superficie bg-superficie-3 text-xs font-semibold"
          style={{ width: tamanho + 4, height: tamanho + 4 }}
        >
          +{resto}
        </span>
      )}
    </span>
  );
}
