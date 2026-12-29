import { ViewTransition } from "react";
import { Lock, Trash2 } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { selecaoPessoa } from "@/lib/pessoa";
import { exigirFamilia } from "@/lib/familia";
import { deveBorrar, jaFezCheckinHoje, selecaoDoCartao } from "@/lib/consultas";
import { tituloDoTreino } from "@/lib/atividades";
import { deDate, hora, rotuloDia, tempoRelativo } from "@/lib/datas";
import { apagarCheckin, apagarComentario } from "@/acoes/checkins";
import { Avatar } from "@/componentes/Avatar";
import { BotaoCurtir } from "@/componentes/BotaoCurtir";
import { BotaoVoltar } from "@/componentes/BotaoVoltar";
import { FormComentario } from "@/componentes/FormComentario";
import { FotoCheckin } from "@/componentes/FotoCheckin";
import { BotaoConfirmar } from "@/componentes/BotaoConfirmar";
import { IconeAtividade } from "@/componentes/IconeAtividade";

export const metadata = { title: "Check-in" };

export default async function PaginaCheckin({ params }: PageProps<"/checkin/[id]">) {
  const { usuario } = await exigirFamilia();
  const { id } = await params;

  // Não filtra pela família ativa: o push de outra família da pessoa abre aqui.
  const checkin = await prisma.checkin.findFirst({
    where: { id, familia: { membros: { some: { usuarioId: usuario.id } } } },
    select: {
      ...selecaoDoCartao(usuario.id),
      familiaId: true,
      familia: { select: { borrarAtePostar: true } },
      comentarios: {
        orderBy: { criadoEm: "asc" },
        select: { id: true, texto: true, criadoEm: true, usuario: { select: selecaoPessoa } },
      },
    },
  });
  if (!checkin) notFound();

  const borrado = deveBorrar(
    checkin,
    { id: usuario.id, postouHoje: await jaFezCheckinHoje(checkin.familiaId, usuario.id) },
    checkin.familia.borrarAtePostar,
  );

  const meu = checkin.usuarioId === usuario.id;
  const primeiroNome = checkin.usuario.nome.split(" ")[0];
  const titulo = tituloDoTreino(checkin) ?? (meu ? "Seu check-in" : `Check-in de ${primeiroNome}`);
  const n = checkin.comentarios.length;
  // No celular, os botões do alto respeitam o recorte da câmera.
  const topo = "absolute top-[max(1rem,env(safe-area-inset-top))]";

  return (
    <div className="detalhe">
      <div className="detalhe-foto">
        <FotoCheckin
          checkin={checkin}
          versao={borrado ? "borrada" : "original"}
          sizes="(max-width: 48rem) 100vw, 40rem"
          prioridade
          className="md:max-h-[calc(100svh-9rem)] md:min-h-80 md:w-full md:rounded-3xl"
          style={{ aspectRatio: `${checkin.largura} / ${checkin.altura}` }}
        />
        <BotaoVoltar href="/" className={`btn-flutuante ${topo} left-4`} />
        <div className={`${topo} right-4 flex gap-2.5`}>
          {meu && (
            <BotaoConfirmar
              acao={apagarCheckin.bind(null, checkin.id)}
              pergunta="Apagar este check-in?"
              detalhe="A foto some do feed e o dia deixa de contar nos desafios."
              textoConfirmar="Apagar"
              rotulo="Apagar check-in"
              className="btn-flutuante"
            >
              <Trash2 className="size-5" aria-hidden />
            </BotaoConfirmar>
          )}
        </div>
        {borrado && (
          <div className="absolute inset-0 grid place-content-center justify-items-center gap-4 bg-black/30 p-8 pb-14 text-center text-white">
            <Lock className="size-8" aria-hidden />
            <p className="max-w-60 text-lg leading-6 font-semibold text-balance">
              Faça o seu <span className="whitespace-nowrap">check-in</span> de hoje para ver
            </p>
            <Link href="/checkin/novo" className="btn bg-white text-tinta">
              Fazer check-in
            </Link>
          </div>
        )}
        {!borrado && (
          <div className="absolute right-4 bottom-12 md:bottom-4">
            <BotaoCurtir checkinId={checkin.id} curtido={checkin.curtidas.length > 0} total={checkin._count.curtidas} />
          </div>
        )}
      </div>

      <ViewTransition enter="chegar" default="none">
        <div className="detalhe-folha">
          <h1 className="titulo-pagina text-center md:text-left">
            <span className="block first-letter:uppercase">{titulo}</span>
          </h1>
          <div className="mt-6 flex items-center gap-3.5">
            <Avatar usuario={checkin.usuario} tamanho={48} />
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{meu ? "Você" : checkin.usuario.nome}</p>
              <p className="text-[15px] text-suave">
                <span className="inline-block first-letter:uppercase">{rotuloDia(deDate(checkin.dia))}</span>, às{" "}
                {hora(checkin.criadoEm)}
              </p>
            </div>
            {checkin.atividade && <IconeAtividade atividade={checkin.atividade} className="size-8" />}
          </div>
          {!borrado && checkin.descricao && (
            <p className="mt-5 text-[17px] leading-relaxed wrap-anywhere whitespace-pre-line">{checkin.descricao}</p>
          )}

          <section id="comentarios" className="mt-7 border-t border-borda pt-7">
            <h2 className="subtitulo">{n === 0 ? "Comentários" : `${n} comentário${n === 1 ? "" : "s"}`}</h2>
            {borrado ? (
              <p className="mt-2 text-suave">Os comentários aparecem depois do seu check-in de hoje.</p>
            ) : (
              <>
                {n === 0 && <p className="mt-1 text-suave">Ninguém comentou ainda. Mande um incentivo!</p>}
                <ul className="mt-5 space-y-6">
                  {checkin.comentarios.map((c) => (
                    <li key={c.id} className="surgir flex gap-3">
                      <Avatar usuario={c.usuario} tamanho={40} />
                      <div className="min-w-0 flex-1">
                        <p className="flex items-baseline gap-2">
                          <span className="truncate font-semibold">{c.usuario.id === usuario.id ? "Você" : c.usuario.nome}</span>
                          <span className="shrink-0 text-sm text-suave">{tempoRelativo(c.criadoEm)}</span>
                        </p>
                        <p className="mt-0.5 wrap-anywhere whitespace-pre-line">{c.texto}</p>
                        {c.usuario.id === usuario.id && (
                          <BotaoConfirmar
                            acao={apagarComentario.bind(null, c.id)}
                            pergunta="Apagar este comentário?"
                            textoConfirmar="Apagar"
                            className="link -mb-2 min-h-11 text-sm text-suave"
                          >
                            Apagar
                          </BotaoConfirmar>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <FormComentario checkinId={checkin.id} />
                </div>
              </>
            )}
          </section>
        </div>
      </ViewTransition>
    </div>
  );
}
