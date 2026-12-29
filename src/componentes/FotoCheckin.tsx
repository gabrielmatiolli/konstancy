import { ViewTransition } from "react";
import Image from "next/image";

interface Props {
  checkin: { id: string; descricao?: string | null; usuario?: { nome: string } };
  /** thumb 240px · media 720px · borrada (Surpresa do dia) · original 1440px. */
  versao: "thumb" | "media" | "borrada" | "original";
  sizes: string;
  /** É o que aparece primeiro na tela: carrega já. */
  prioridade?: boolean;
  className?: string;
  style?: React.CSSProperties;
  "data-foto"?: string;
}

/** A foto de um check-in em qualquer tamanho; quem usa define a proporção e os cantos. */
export function ImagemDoCheckin({ checkin, versao, sizes, prioridade = false, className = "", ...resto }: Props) {
  const { id, descricao, usuario } = checkin;
  return (
    <div className={`relative overflow-hidden bg-superficie-2 ${className}`} {...resto}>
      <Image
        src={`/api/fotos/${id}${versao === "original" ? "" : `?v=${versao}`}`}
        alt={usuario ? `Check-in de ${usuario.nome}${descricao ? `: ${descricao}` : ""}` : ""}
        fill
        unoptimized
        loading={prioridade ? "eager" : "lazy"}
        fetchPriority={prioridade ? "high" : "auto"}
        sizes={sizes}
        className="object-cover"
      />
    </div>
  );
}

/**
 * A mesma foto, com a transição entre telas: tocar nela no feed ou no painel a
 * faz crescer até virar a foto da tela do check-in. O nome da transição só pode
 * existir uma vez por tela; onde a foto se repete, use ImagemDoCheckin.
 * `data-foto` deixa o esqueleto daquela tela achar a foto que já está carregada.
 */
export function FotoCheckin(props: Props) {
  return (
    <ViewTransition name={`foto-${props.checkin.id}`} share="foto" default="none">
      <ImagemDoCheckin {...props} data-foto={props.checkin.id} />
    </ViewTransition>
  );
}
