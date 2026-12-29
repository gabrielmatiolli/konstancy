import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { Avatar } from "@/componentes/Avatar";
import { BotaoCurtir } from "@/componentes/BotaoCurtir";
import { FotoCheckin } from "@/componentes/FotoCheckin";
import { IconeAtividade } from "@/componentes/IconeAtividade";
import { resumoDoTreino } from "@/lib/atividades";
import { hora, tempoRelativo } from "@/lib/datas";
import type { CheckinDoCartao } from "@/lib/consultas";

/**
 * O que fica no alto da foto: a etiqueta, se houver, e o coração. A etiqueta
 * usa a largura que o coração deixa livre; o toque nela passa para a foto.
 */
function AltoDaFoto({ checkin, children }: { checkin: CheckinDoCartao; children?: React.ReactNode }) {
  return (
    <div className="pointer-events-none absolute inset-x-3 top-3 flex items-start gap-2">
      {children}
      <div className="pointer-events-auto ml-auto shrink-0">
        <BotaoCurtir checkinId={checkin.id} curtido={checkin.curtidas.length > 0} total={checkin._count.curtidas} />
      </div>
    </div>
  );
}

function Comentarios({ checkin, className }: { checkin: CheckinDoCartao; className: string }) {
  const n = checkin._count.comentarios;
  return (
    <Link
      href={`/checkin/${checkin.id}#comentarios`}
      aria-label={n === 0 ? "Comentar" : `${n} comentário${n === 1 ? "" : "s"}`}
      className={`flex shrink-0 items-center gap-1.5 font-semibold ${className}`}
    >
      <MessageCircle className="size-5" strokeWidth={1.9} aria-hidden />
      {n > 0 && <span className="tabular-nums">{n}</span>}
    </Link>
  );
}

/** Treino de hoje: a foto grande, quem fez e o que contou. */
export function CartaoCheckin({
  checkin,
  sozinho = false,
  prioridade = false,
}: {
  checkin: CheckinDoCartao;
  /** Único do dia: no computador ocupa a largura toda, deitado. */
  sozinho?: boolean;
  /** Primeiro card do feed: carrega já, é o que aparece primeiro na tela. */
  prioridade?: boolean;
}) {
  const resumo = resumoDoTreino(checkin);
  return (
    <article>
      <div className="relative">
        <Link href={`/checkin/${checkin.id}`} className="block rounded-3xl">
          <FotoCheckin
            checkin={checkin}
            versao="media"
            sizes="(max-width: 48rem) 90vw, 22rem"
            prioridade={prioridade}
            className={`aspect-4/5 rounded-3xl ${sozinho ? "sm:aspect-3/2" : ""}`}
          />
        </Link>
        <AltoDaFoto checkin={checkin}>
          {resumo && (
            <span className="pilula h-9 min-w-0 text-sm">
              <IconeAtividade atividade={checkin.atividade} className="size-[18px]" />
              <span className="truncate">{resumo}</span>
            </span>
          )}
        </AltoDaFoto>
      </div>
      <div className="mt-3 flex items-center gap-3">
        <Avatar usuario={checkin.usuario} tamanho={40} />
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold">{checkin.usuario.nome}</p>
          <p className="truncate text-sm text-suave">{tempoRelativo(checkin.criadoEm)}</p>
        </div>
        <Comentarios checkin={checkin} className="btn-icone -mr-2 w-auto min-w-11 px-3" />
      </div>
      {checkin.descricao && <p className="mt-2 line-clamp-3 text-[15px] wrap-anywhere whitespace-pre-line">{checkin.descricao}</p>}
    </article>
  );
}

/** Treino dos dias anteriores: o mesmo card, menor, para caber lado a lado. */
export function MiniCheckin({ checkin }: { checkin: CheckinDoCartao }) {
  return (
    <article>
      <div className="relative">
        <Link href={`/checkin/${checkin.id}`} className="block rounded-cartao">
          <FotoCheckin checkin={checkin} versao="media" sizes="14rem" className="aspect-square rounded-cartao" />
        </Link>
        <AltoDaFoto checkin={checkin} />
      </div>
      <div className="mt-2.5 flex items-center gap-2">
        <p className="min-w-0 flex-1 truncate font-semibold">{checkin.usuario.nome}</p>
        {checkin._count.comentarios > 0 && <Comentarios checkin={checkin} className="relative text-sm after:absolute after:-inset-3" />}
      </div>
      <p className="truncate text-sm text-suave">
        {[resumoDoTreino(checkin), hora(checkin.criadoEm)].filter(Boolean).join(" · ")}
      </p>
      {checkin.descricao && <p className="truncate text-sm text-suave">{checkin.descricao}</p>}
    </article>
  );
}
