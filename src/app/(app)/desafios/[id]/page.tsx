import { ViewTransition } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Flag, Gift, Trash2 } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { exigirFamilia } from "@/lib/familia";
import { fotosDoDesafio, jaFezCheckinHoje } from "@/lib/consultas";
import { calcularPlacar, statusDoDesafio } from "@/lib/desafios";
import { deDate, diasEntre, diferencaEmDias, hoje, rotuloCurto, somarDias } from "@/lib/datas";
import { apagarDesafio, deixarDeParticipar, participar } from "@/acoes/desafios";
import { Avatar } from "@/componentes/Avatar";
import { BotaoConfirmar } from "@/componentes/BotaoConfirmar";
import { ColagemDoDesafio } from "@/componentes/ColagemDoDesafio";
import { GradeDias, type LinhaDaGrade } from "@/componentes/GradeDias";
import { Louro } from "@/componentes/Louro";

export const metadata = { title: "Desafio" };

/** Quantos dias cabem na fita do placar numa tela de celular. */
const COLUNAS_MAX = 7;

const lista = new Intl.ListFormat("pt-BR");
const dias = (n: number) => `${n} dia${n === 1 ? "" : "s"}`;

export default async function PaginaDesafio({ params }: PageProps<"/desafios/[id]">) {
  const { usuario, familia, papel } = await exigirFamilia();
  const { id } = await params;

  const desafio = await prisma.desafio.findFirst({
    where: { id, familiaId: familia.id },
    include: { criador: { select: { nome: true } } },
  });
  if (!desafio) notFound();

  const [placar, fotos] = await Promise.all([
    calcularPlacar(desafio),
    jaFezCheckinHoje(familia.id, usuario.id).then((postouHoje) =>
      fotosDoDesafio(desafio, { id: usuario.id, postouHoje }, familia.borrarAtePostar, 3),
    ),
  ]);

  const dia = hoje();
  const inicio = deDate(desafio.dataInicio);
  const fim = deDate(desafio.dataFim);
  const status = statusDoDesafio(desafio);
  const participo = placar.linhas.some((l) => l.usuarioId === usuario.id);
  const lideres = placar.linhas.filter((l) => placar.lideres.includes(l.usuarioId));
  const nomesDosLideres = lista.format(lideres.map((l) => (l.usuarioId === usuario.id ? "Você" : l.nome.split(" ")[0])));
  const restam = diferencaEmDias(dia, fim);
  const podeApagar = desafio.criadorId === usuario.id || papel === "ADMIN";

  // A fita sai do 1º dia do desafio; quando passa de uma semana, anda junto com o hoje.
  const seteAtras = somarDias(dia < fim ? dia : fim, -(COLUNAS_MAX - 1));
  const recorte = seteAtras > inicio;
  const primeiro = recorte ? seteAtras : inicio;
  const ultimo = somarDias(primeiro, COLUNAS_MAX - 1);
  const colunas = diasEntre(primeiro, ultimo < fim ? ultimo : fim);

  const linhas: LinhaDaGrade[] = placar.linhas.map((l) => ({
    pessoa: { id: l.usuarioId, nome: l.nome, avatarVersao: l.avatarVersao },
    dias: l.datas,
    total: l.dias,
    posicao: `${l.posicao}º`,
    lider: placar.lideres.includes(l.usuarioId),
  }));

  const situacao = {
    encerrado: "Encerrado",
    agendado: `Começa em ${dias(diferencaEmDias(dia, inicio))}`,
    ativo: `Dia ${placar.diasDecorridos} de ${placar.totalDias} · ${restam === 0 ? "último dia" : `falta${restam === 1 ? "" : "m"} ${dias(restam)}`}`,
  }[status];

  const topo = "absolute top-[max(1rem,env(safe-area-inset-top))]";

  return (
    <div className="detalhe">
      <div className="detalhe-foto">
        <ColagemDoDesafio
          fotos={fotos}
          sizes="(max-width: 48rem) 70vw, 28rem"
          prioridade
          className={`md:aspect-4/3 md:rounded-3xl ${fotos.length > 0 ? "aspect-4/3" : "aspect-2/1 pb-6 md:pb-0"}`}
        />
        <Link href="/desafios" aria-label="Voltar para desafios" className={`btn-flutuante ${topo} left-4`}>
          <ArrowLeft className="size-5" strokeWidth={2.2} aria-hidden />
        </Link>
        {podeApagar && (
          <BotaoConfirmar
            acao={apagarDesafio.bind(null, desafio.id)}
            pergunta="Apagar este desafio?"
            detalhe="Os check-ins continuam no feed; só o desafio e o placar somem."
            textoConfirmar="Apagar"
            rotulo="Apagar desafio"
            className={`btn-flutuante ${topo} right-4`}
          >
            <Trash2 className="size-5" aria-hidden />
          </BotaoConfirmar>
        )}
      </div>

      <ViewTransition enter="chegar" default="none">
        <div className="detalhe-folha">
          <div className="text-center md:text-left">
            <h1 className="titulo-pagina">{desafio.titulo}</h1>
            <p className="mt-1.5 text-suave tabular-nums">{situacao}</p>
          </div>

          {status === "encerrado" && (
            <div className="mt-6 rounded-3xl bg-superficie-2 px-5 py-7 text-center">
              {lideres.length > 0 ? (
                <Louro altura={76}>
                  <span className="max-w-48">
                    <span className="block text-2xl leading-7 font-bold tracking-[-0.02em] text-balance wrap-anywhere">{nomesDosLideres}</span>
                    <span className="mt-1 block text-suave">
                      {lideres.length > 1 ? "Empate" : "Venceu"}, com {dias(lideres[0].dias)}
                    </span>
                  </span>
                </Louro>
              ) : (
                <p className="text-suave">Encerrado sem check-ins.</p>
              )}
            </div>
          )}

          <ul className="mt-6 space-y-4 border-t border-borda pt-6">
            <Destaque icone={<Gift />} titulo={desafio.premio} texto="Prêmio para quem vencer" />
            <Destaque
              icone={<CalendarDays />}
              titulo={`De ${rotuloCurto(inicio)} a ${rotuloCurto(fim)}`}
              texto={`${dias(placar.totalDias)} de desafio`}
            />
          </ul>

          <section className="mt-7 border-t border-borda pt-7">
            <h2 className="subtitulo">{status === "agendado" ? "Quem participa" : "Placar"}</h2>
            {status === "ativo" && lideres.length > 0 && (
              <p className="mt-1 text-suave">
                {lideres.length > 1
                  ? `${nomesDosLideres} empatados na frente, com ${dias(lideres[0].dias)}.`
                  : `${nomesDosLideres} está na frente, com ${dias(lideres[0].dias)}.`}
              </p>
            )}
            {linhas.length === 0 ? (
              <p className="mt-2 text-suave">Ninguém participando ainda.</p>
            ) : status === "agendado" ? (
              // Antes de começar não há placar: só os rostos.
              <ul className="mt-5 grid grid-cols-[repeat(auto-fill,minmax(4.75rem,1fr))] gap-y-5">
                {linhas.map(({ pessoa }) => (
                  <li key={pessoa.id} className="flex flex-col items-center gap-2 text-sm leading-4">
                    <Avatar usuario={pessoa} tamanho={56} />
                    <span className={pessoa.id === usuario.id ? "font-semibold" : ""}>
                      {pessoa.id === usuario.id ? "Você" : pessoa.nome.split(" ")[0]}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-4">
                <GradeDias linhas={linhas} colunas={colunas} hoje={dia} euId={usuario.id} rotulo="Placar do desafio por dia" />
                {recorte && <p className="dica">Últimos 7 dias. O número à direita soma o desafio inteiro.</p>}
              </div>
            )}
          </section>

          <section className="mt-7 border-t border-borda pt-7">
            <h2 className="subtitulo">Como se ganha</h2>
            <ul className="mt-4 space-y-4">
              <Destaque
                icone={<Flag />}
                titulo="Vence quem preencher mais dias"
                texto="Dois treinos no mesmo dia contam como um. Empate divide o prêmio."
              />
            </ul>
            {desafio.descricao && <p className="mt-5 leading-relaxed wrap-anywhere whitespace-pre-line">{desafio.descricao}</p>}
            <p className="mt-5 text-[15px] text-suave">Criado por {desafio.criador.nome.split(" ")[0]}.</p>
          </section>

          {status !== "encerrado" &&
            (participo ? (
              <div className="mt-6 border-t border-borda pt-4 text-center md:text-left">
                <BotaoConfirmar
                  acao={deixarDeParticipar.bind(null, desafio.id)}
                  pergunta="Sair deste desafio?"
                  detalhe="Seus check-ins continuam valendo se você entrar de novo."
                  textoConfirmar="Sair"
                  className="link min-h-11"
                >
                  Sair do desafio
                </BotaoConfirmar>
              </div>
            ) : (
              <form
                action={participar.bind(null, desafio.id)}
                className="sticky bottom-[calc(var(--altura-nav)+env(safe-area-inset-bottom)+0.75rem)] mt-8 md:bottom-6"
              >
                <button className="btn-primario min-h-14 w-full shadow-3">Participar do desafio</button>
              </form>
            ))}
        </div>
      </ViewTransition>
    </div>
  );
}

function Destaque({ icone, titulo, texto }: { icone: React.ReactNode; titulo: string; texto: string }) {
  return (
    <li className="flex gap-4">
      <span className="mt-0.5 shrink-0 [&>svg]:size-6" aria-hidden>
        {icone}
      </span>
      <span className="min-w-0">
        <span className="block font-semibold text-pretty wrap-anywhere">{titulo}</span>
        <span className="block text-[15px] text-pretty text-suave">{texto}</span>
      </span>
    </li>
  );
}
