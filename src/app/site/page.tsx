import type { Metadata, Viewport } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import {
  BarChart3,
  Bell,
  CalendarCheck,
  Camera,
  Check,
  ChevronDown,
  EyeOff,
  Flame,
  House,
  LayoutGrid,
  Lock,
  MessageCircle,
  Plus,
  ShieldCheck,
  Smartphone,
  Trophy,
  Users,
  Wallet,
  X,
} from "lucide-react";
import { DiasDaSemana, Fita } from "@/componentes/GradeDias";
import { IconeAtividade } from "@/componentes/IconeAtividade";
import { Marca, Simbolo } from "@/componentes/Marca";
import { PularParaConteudo } from "@/componentes/PularParaConteudo";
import { diasEntre } from "@/lib/datas";
import { DIAS_DE_TESTE, formatarPreco, PLANOS, precoPorPessoa, type IdDoPlano, type Plano } from "@/lib/planos";
import fotoAlongamento from "./fotos/alongamento.webp";
import fotoCaminhada from "./fotos/caminhada-vo.webp";
import fotoCasal from "./fotos/casal.webp";
import fotoComemoracao from "./fotos/comemoracao.webp";
import fotoCorrida from "./fotos/corrida-vo.webp";
import fotoCriancas from "./fotos/criancas.webp";
import fotoDomingo from "./fotos/domingo.webp";
import fotoDupla from "./fotos/dupla.webp";
import fotoFamilia from "./fotos/familia.webp";
import fotoFinal from "./fotos/final.webp";
import fotoFlexao from "./fotos/flexao-pai.webp";
import fotoGrande from "./fotos/grande.webp";
import fotoMaeFilho from "./fotos/mae-filho.webp";
import rostoLu from "./fotos/rosto-lu.webp";
import rostoPai from "./fotos/rosto-pai.webp";
import rostoVo from "./fotos/rosto-vo.webp";

const descricao =
  "O check-in diário da família: cada um posta a foto do treino e todo mundo vê quem apareceu. Desafios com prêmio, sequência de dias e 7 dias grátis para testar.";

export const metadata: Metadata = {
  title: { absolute: "Konstancy · A família inteira treinando junto" },
  description: descricao,
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL) : undefined,
  alternates: { canonical: "/" },
  openGraph: { title: "A vó já treinou hoje. E você?", description: descricao, locale: "pt_BR", type: "website", siteName: "Konstancy" },
  twitter: { card: "summary_large_image", title: "A vó já treinou hoje. E você?", description: descricao },
};

// A vitrine tem um tema só, o das fotos sobre branco. O app segue o do aparelho.
export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

const LINK_PADRAO = "/cadastro?plano=FAMILIA";
const menorPreco = formatarPreco(Math.min(...PLANOS.map((p) => p.precoCentavos)));

const COLUNA = "mx-auto w-full max-w-[75rem] px-5 md:px-10";
const SECAO = "py-14 md:py-20";
const TITULO =
  "text-[clamp(2rem,8.4vw,2.5rem)] leading-[1.05] font-bold tracking-[-0.035em] text-balance md:text-[clamp(2.6rem,4.3vw,3.375rem)]";
const TEXTO = "text-lg leading-7 text-pretty text-suave md:text-xl md:leading-8";

/* ------------------------------------------------------------------ *
 * A família dos exemplos: as mesmas pessoas na página inteira.
 * ------------------------------------------------------------------ */

/** As fotos de hoje. A que falta no mosaico é a de quem está lendo. */
const HOJE = [
  {
    foto: fotoCorrida,
    nome: "Vó",
    tempo: "40 min",
    atividade: "Corrida",
    alt: "Mulher de cabelos grisalhos correndo sorrindo em um parque à beira de um lago",
    // Espelhada: as árvores seguram o canto da moldura e ela corre para o resto da família.
    foco: "-scale-x-100 object-[22%_40%]",
  },
  { foto: fotoFlexao, nome: "Pai", tempo: "20 min", atividade: "Funcional", alt: "Pai fazendo flexão em casa com a filha deitada nas costas", foco: "" },
  { foto: fotoDupla, nome: "Lu e Rafa", tempo: "35 min", atividade: "Corrida", alt: "Casal correndo junto em um parque da cidade", foco: "object-[60%_50%]" },
  { foto: fotoCriancas, nome: "Primos", tempo: "1 h", atividade: "Futebol", alt: "Família brincando com as crianças em um gramado", foco: "object-[62%_50%]" },
];

const GARANTIAS = [
  { Icone: CalendarCheck, titulo: `${DIAS_DE_TESTE} dias grátis`, texto: "Cancele antes e não paga nada." },
  { Icone: Wallet, titulo: "Sem fidelidade", texto: "Cancele pelo app, quando quiser." },
  { Icone: Users, titulo: "Só um paga", texto: "O resto da família entra de graça." },
  { Icone: ShieldCheck, titulo: "Fotos privadas", texto: "Só quem está na família vê." },
];

const DESCULPAS = [
  { nome: "Rafa", rosto: null, texto: "Segunda eu começo." },
  { nome: "Pai", rosto: rostoPai, texto: "Hoje choveu." },
  { nome: "Lu", rosto: rostoLu, texto: "Tô sem tempo." },
];

const PASSOS = [
  {
    Icone: Users,
    titulo: "Crie a família",
    texto: `Escolha o plano e use ${DIAS_DE_TESTE} dias de graça. Em dois minutos está pronto, e só você assina.`,
  },
  {
    Icone: MessageCircle,
    titulo: "Chame no WhatsApp",
    texto: "Mande o link de convite no grupo. Quem clica cria a conta e cai direto na família, sem pagar nada.",
  },
  {
    Icone: Camera,
    titulo: "Poste uma foto por dia",
    texto: "Treinou? Tira a foto e posta. Academia, corrida, caminhada na praça ou dança na sala: tudo vale.",
  },
];

const ROSTOS = [
  { nome: "Vó", rosto: rostoVo },
  { nome: "Pai", rosto: rostoPai },
  { nome: "Lu", rosto: rostoLu },
  { nome: "Você", rosto: null },
];

const FOTOS_DA_SURPRESA = [
  { foto: fotoFamilia, nome: "Pai e Bia", treino: "Bike · 50 min", foco: "object-[72%_60%]" },
  { foto: fotoCaminhada, nome: "Vó", treino: "Caminhada · 45 min", foco: "object-[38%_50%]" },
  { foto: fotoCasal, nome: "Lu e Rafa", treino: "Corrida · 30 min", foco: "object-[50%_40%]" },
];

/** "1101" → os dias marcados com 1, para as fitas de exemplo. */
function marcar(colunas: string[], desenho: string) {
  return new Set(colunas.filter((_, i) => desenho[i] === "1"));
}

const MES = diasEntre("2026-11-01", "2026-11-30");
const FITAS = [
  { nome: "Vó", rosto: rostoVo, dias: marcar(MES, "111111111111111111111111111111"), legenda: "30 dias seguidos" },
  { nome: "Pai", rosto: rostoPai, dias: marcar(MES, "011011110111100110111111111111"), legenda: "12 dias seguidos" },
  { nome: "Lu", rosto: rostoLu, dias: marcar(MES, "110010110001101110011011111111"), legenda: "8 dias seguidos" },
  { nome: "Você", rosto: null, dias: new Set<string>(), legenda: "Começa hoje" },
];

const SEMANA = diasEntre("2026-11-23", "2026-11-29");
const PLACAR = [
  { nome: "Vó", rosto: rostoVo, posicao: "1º", dias: marcar(SEMANA, "1111101") },
  { nome: "Pai", rosto: rostoPai, posicao: "2º", dias: marcar(SEMANA, "1101110") },
  { nome: "Lu", rosto: rostoLu, posicao: "3º", dias: marcar(SEMANA, "0110011") },
];

const PUBLICOS = [
  {
    foto: fotoMaeFilho,
    titulo: "Quem mora longe",
    texto: "Cada um na sua cidade, todo mundo no mesmo placar. É um jeito de ver a mãe todo dia, mesmo a 800 km.",
  },
  {
    foto: fotoAlongamento,
    titulo: "Quem tem criança em casa",
    texto: "Alongar na sala com os pequenos conta. Eles crescem achando que se mexer é coisa de família.",
  },
  {
    foto: fotoDupla,
    titulo: "Casais e amigos",
    texto: "Combinar de treinar é fácil. Difícil é explicar por que a sua foto não apareceu hoje.",
  },
];

const RECURSOS = [
  { Icone: Camera, titulo: "Check-in com foto", texto: "Foto, atividade, duração e uma legenda. Leva menos de um minuto." },
  { Icone: EyeOff, titulo: "Surpresa do dia", texto: "As fotos de hoje ficam borradas até você postar. Dá para desligar." },
  { Icone: Trophy, titulo: "Desafios com prêmio", texto: "Data de início, data de fim e placar que se atualiza sozinho." },
  { Icone: Flame, titulo: "Sequência de dias", texto: "Cada dia seguido aumenta a fita, e ninguém quer ver a sua cortada." },
  { Icone: BarChart3, titulo: "Painel da família", texto: "Quem treinou em cada dia, em um mural de 7, 14 ou 30 dias." },
  { Icone: Bell, titulo: "Avisos no celular", texto: "Quando alguém treina, curte ou comenta, e um lembrete no fim da tarde." },
  { Icone: MessageCircle, titulo: "Curtidas e comentários", texto: "O incentivo (e a zoeira) fica junto da foto, sem poluir o grupo." },
  { Icone: Smartphone, titulo: "Leve em qualquer celular", texto: "Android e iPhone, sem passar pela loja e sem ocupar memória." },
];

const COMPARACAO = [
  { item: "Mostra quem treinou e quem sumiu", konstancy: true, grupo: false, app: false },
  { item: "Foto do dia fica guardada e organizada", konstancy: true, grupo: false, app: true },
  { item: "Desafio com placar automático", konstancy: true, grupo: false, app: true },
  { item: "Lembrete para quem ainda não treinou", konstancy: true, grupo: false, app: true },
  { item: "Caminhada da vó vale tanto quanto maratona", konstancy: true, grupo: true, app: false },
  { item: "Feito para família, não para atleta", konstancy: true, grupo: true, app: false },
];

const FOTO_DO_PLANO: Record<IdDoPlano, StaticImageData> = { DUPLA: fotoCasal, FAMILIA: fotoFamilia, GRANDE: fotoGrande };

const PERGUNTAS = [
  {
    p: "Preciso baixar na loja de aplicativos?",
    r: "Não. Abra o link no celular e adicione à tela inicial. O ícone fica junto dos seus apps e funciona no Android e no iPhone, sem ocupar memória.",
  },
  {
    p: "Todo mundo da família precisa pagar?",
    r: "Não. Só quem cria a família assina. O resto entra de graça pelo link de convite, até o limite de pessoas do plano.",
  },
  {
    p: `Como funcionam os ${DIAS_DE_TESTE} dias grátis?`,
    r: `Você cadastra o cartão e usa tudo por ${DIAS_DE_TESTE} dias. Se cancelar antes do fim, não paga nada. Se continuar, a cobrança passa a ser mensal, no cartão.`,
  },
  {
    p: "Posso cancelar quando quiser?",
    r: "Pode, pelo próprio app, sem multa e sem falar com ninguém. O acesso continua até o fim do período já pago.",
  },
  {
    p: "Minha mãe não se dá bem com tecnologia. Ela consegue usar?",
    r: "É um botão grande para tirar a foto, e pronto. Quem entra pelo convite já cai na família certa, sem nada para configurar.",
  },
  {
    p: "Precisa ser treino de academia?",
    r: "Não. Caminhada, bicicleta, dança, pilates, futebol com os filhos. Quem define o que vale é a família.",
  },
  {
    p: "E se a família crescer?",
    r: "Troque de plano pelo app quando quiser. Check-ins, fotos e desafios continuam todos lá.",
  },
  {
    p: "Tem que ser família mesmo?",
    r: "Família é quem você chamar: casal, amigos da corrida, a turma do trabalho.",
  },
  {
    p: "Quem consegue ver as minhas fotos?",
    r: "Só as pessoas da sua família no Konstancy. As fotos não ficam públicas e não aparecem em busca nenhuma.",
  },
];

/* ------------------------------------------------------------------ *
 * Peças
 * ------------------------------------------------------------------ */

/** Rosto da família dos exemplos. Quem não tem foto é quem ainda falta. */
function Rosto({ rosto, nome, tamanho, className = "" }: { rosto: StaticImageData | null; nome: string; tamanho: number; className?: string }) {
  if (rosto) {
    return <Image src={rosto} alt="" width={tamanho} height={tamanho} className={`shrink-0 rounded-full ${className}`} />;
  }
  return (
    <span
      aria-hidden
      className={`grid shrink-0 place-items-center rounded-full font-semibold ${
        nome === "Você" ? "border-2 border-dashed border-marca-viva bg-fundo text-marca-forte" : "bg-[#3e5c7a] text-white"
      } ${className}`}
      style={{ width: tamanho, height: tamanho, fontSize: tamanho * 0.42 }}
    >
      {nome === "Você" ? "?" : nome.charAt(0)}
    </span>
  );
}

/** Reprodução do início do app, com os mesmos componentes e cores. */
function TelaDoApp() {
  return (
    <div
      role="img"
      aria-label="Tela inicial do app: três de quatro pessoas da família já treinaram hoje, e as fotos delas ficam borradas até você postar a sua"
      className="w-[19.5rem] rounded-[2.9rem] bg-[#1b201d] p-2 shadow-3"
    >
      <div className="overflow-hidden rounded-[2.4rem] bg-fundo">
        <div className="px-4 pt-7 pb-4">
          <div className="flex items-start justify-between">
            <p className="text-xl leading-6 font-bold tracking-[-0.025em]">
              Família Silva
              <span className="block text-[13px] leading-5 font-normal tracking-normal text-suave">Terça, 29 de dezembro</span>
            </p>
            <Simbolo altura={26} />
          </div>
          <p className="mt-4 flex h-14 items-center justify-between rounded-full bg-superficie pr-1.5 pl-5 text-[15px] leading-5 font-semibold shadow-3">
            <span>
              Fazer check-in
              <span className="block text-xs leading-4 font-normal text-suave">Foto, atividade e tempo</span>
            </span>
            <span className="grid size-11 place-items-center rounded-full bg-marca text-marca-texto">
              <Camera className="size-5" />
            </span>
          </p>
          <div className="mt-5 flex justify-between px-1">
            {ROSTOS.map(({ nome, rosto }) => (
              <span key={nome} className={`grid justify-items-center gap-2 text-xs ${rosto ? "font-medium" : "text-suave"}`}>
                <span className="relative">
                  <Rosto
                    rosto={rosto}
                    nome={nome}
                    tamanho={48}
                    className={rosto ? "ring-2 ring-marca-viva ring-offset-2 ring-offset-fundo" : ""}
                  />
                  {rosto && (
                    <span className="absolute -right-1 -bottom-1 grid size-[18px] place-items-center rounded-full border-2 border-fundo bg-marca text-marca-texto">
                      <Check className="size-2.5" strokeWidth={4} />
                    </span>
                  )}
                </span>
                {nome}
              </span>
            ))}
          </div>
          <p className="mt-5 text-lg leading-6 font-semibold tracking-[-0.015em]">
            Hoje
            <span className="block text-[13px] leading-5 font-normal tracking-normal text-suave">3 de 4 já treinaram</span>
          </p>
          <div className="relative mt-3 grid h-56 grid-cols-2 grid-rows-2 gap-1 overflow-hidden rounded-2xl">
            {HOJE.slice(0, 3).map(({ foto, foco }, i) => (
              <span key={i} className={`relative overflow-hidden ${i === 0 ? "row-span-2" : ""}`}>
                <span className="absolute inset-0 scale-125 blur-md">
                  <Image src={foto} alt="" fill sizes="160px" className={`object-cover ${foco}`} />
                </span>
              </span>
            ))}
            <span className="absolute inset-x-0 bottom-4 flex justify-center">
              <span className="pilula h-10 px-4 text-sm">
                <Lock className="size-4" /> Poste a sua para ver
              </span>
            </span>
          </div>
        </div>
        <div className="flex h-16 items-center justify-around border-t border-borda px-3 text-suave">
          <House className="size-6 text-marca-forte" strokeWidth={2.1} />
          <LayoutGrid className="size-6" strokeWidth={1.7} />
          <span className="grid size-11 place-items-center rounded-full bg-marca text-marca-texto">
            <Plus className="size-5" strokeWidth={2.4} />
          </span>
          <Trophy className="size-6" strokeWidth={1.7} />
          <Rosto rosto={null} nome="Você" tamanho={26} />
        </div>
      </div>
    </div>
  );
}

/** Um mês da família em fitas: vêm da borda da tela até o rosto de cada um, que é o dia de hoje. */
function MesDaFamilia({ colunas, className }: { colunas: string[]; className: string }) {
  return (
    <ul className={`space-y-5 md:space-y-7 ${className}`}>
      {FITAS.map(({ nome, rosto, dias, legenda }) => (
        <li key={nome} className="flex items-center">
          <div className="desenrolar -ml-4 min-w-0 flex-1" aria-hidden>
            <Fita dias={dias} colunas={colunas} hoje={colunas.at(-1)!} />
          </div>
          <Rosto rosto={rosto} nome={nome} tamanho={56} className="relative z-10 -ml-5 border-4 border-fundo max-md:size-12! md:-ml-13 md:size-18!" />
          <p className="w-34 pl-3 leading-5 md:w-56 md:pl-4 md:text-lg md:leading-6">
            <span className="block font-semibold">{nome}</span>
            <span className="block text-sm text-suave md:text-base">{legenda}</span>
          </p>
        </li>
      ))}
    </ul>
  );
}

function Marcador({ sim, destaque = false }: { sim: boolean; destaque?: boolean }) {
  if (!sim) return <X role="img" aria-label="Não" className="mx-auto size-5 text-borda-forte" />;
  return (
    <span className={`mx-auto grid size-7 place-items-center rounded-full ${destaque ? "bg-marca text-marca-texto" : "text-suave"}`}>
      <Check role="img" aria-label="Sim" className="size-[18px]" strokeWidth={destaque ? 3 : 2} />
    </span>
  );
}

function CartaoDePlano({ plano }: { plano: Plano }) {
  const desafios =
    plano.desafios === null ? "Desafios sem limite" : `${plano.desafios} ${plano.desafios === 1 ? "desafio" : "desafios"} ao mesmo tempo`;
  const recursos = [desafios, "Check-ins e fotos sem limite", "Painel, sequência e avisos no celular"];
  return (
    <article
      className={`flex flex-col overflow-hidden rounded-3xl bg-superficie ${
        plano.destaque ? "shadow-3 outline-2 outline-texto lg:-my-4" : "border border-borda"
      }`}
    >
      <div className="relative hidden aspect-[2/1] lg:block">
        <Image src={FOTO_DO_PLANO[plano.id]} alt="" fill sizes="380px" placeholder="blur" className="object-cover" />
      </div>
      <div className="flex flex-1 flex-col p-6 lg:p-7">
        <h3 className="flex flex-wrap items-center justify-between gap-2 text-2xl leading-8 font-bold tracking-[-0.02em]">
          {plano.nome}
          {plano.destaque && (
            <span className="rounded-full bg-marca-suave px-3 py-1 text-sm leading-5 font-semibold tracking-normal text-marca-forte">
              Recomendado
            </span>
          )}
        </h3>
        <p className="mt-1 text-suave">{plano.chamada}</p>
        <p className="mt-6 flex items-baseline gap-2">
          <span className="text-[44px] leading-none font-bold tracking-[-0.045em] tabular-nums">{formatarPreco(plano.precoCentavos)}</span>
          <span className="text-suave">por mês</span>
        </p>
        <p className="mt-2 font-semibold text-marca-forte">Sai a {precoPorPessoa(plano)} por pessoa</p>

        <div className="mt-6 border-t border-borda pt-5">
          <p className="font-semibold">Até {plano.membros} pessoas</p>
          {/* Um lugar por pessoa: o tamanho do plano se vê antes de ler. */}
          <span className="mt-2.5 flex gap-1.5" aria-hidden>
            {Array.from({ length: plano.membros }, (_, i) => (
              <span key={i} className="aspect-square w-full max-w-5 rounded-full bg-marca-viva" />
            ))}
          </span>
        </div>
        <ul className="mt-5 mb-7 flex-1 space-y-2.5">
          {recursos.map((r) => (
            <li key={r} className="flex items-start gap-3">
              <Check className="mt-0.5 size-5 shrink-0" strokeWidth={1.8} aria-hidden /> {r}
            </li>
          ))}
        </ul>
        <Link href={`/cadastro?plano=${plano.id}`} className={plano.destaque ? "btn-primario w-full" : "btn-suave w-full"}>
          Testar {DIAS_DE_TESTE} dias grátis
        </Link>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ *
 * Página
 * ------------------------------------------------------------------ */

export default function PaginaSite() {
  const contato = process.env.NEXT_PUBLIC_EMAIL_CONTATO;
  const [longe, ...outrosPublicos] = PUBLICOS;

  return (
    <div className="sempre-clara overflow-x-clip pb-20 md:pb-0">
      <PularParaConteudo />
      <header className="sticky top-0 z-20 bg-fundo">
        <div className={`${COLUNA} flex h-16 items-center justify-between gap-4 md:h-20`}>
          <Marca />
          <nav aria-label="Nesta página" className="hidden text-[15px] font-medium lg:flex">
            {[
              ["#como-funciona", "Como funciona"],
              ["#desafios", "Desafios"],
              ["#planos", "Planos"],
              ["#perguntas", "Perguntas"],
            ].map(([href, rotulo]) => (
              <a key={href} href={href} className="flex min-h-11 items-center rounded-full px-4 transition-colors hover:bg-superficie-2">
                {rotulo}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/entrar" className="btn min-h-11 px-4 text-[15px] hover:bg-superficie-2">
              Entrar
            </Link>
            <Link href={LINK_PADRAO} className="btn-primario hidden min-h-11 px-5 text-[15px] md:inline-flex">
              Testar grátis
            </Link>
          </div>
        </div>
      </header>

      <main id="conteudo">
        <section className={`${COLUNA} pt-5 md:pt-8`}>
          <h1 className="text-[clamp(2.9rem,13vw,3.75rem)] leading-[0.96] font-bold tracking-[-0.05em] md:text-[clamp(3.5rem,min(7.4vw,11svh),5.9rem)]">
            A vó já treinou hoje. <span className="block text-marca">E você?</span>
          </h1>
          <div className="mt-5 md:mt-6 md:flex md:items-end md:justify-between md:gap-12">
            <p className={`max-w-[35rem] ${TEXTO}`}>
              O Konstancy é o check-in diário da sua família. Cada um posta a foto do treino, todo mundo vê quem apareceu, e fica bem
              difícil inventar desculpa.
            </p>
            <div className="mt-6 shrink-0 text-center md:mt-0 md:text-right">
              <Link href={LINK_PADRAO} className="btn-primario min-h-14 w-full px-8 text-[17px] md:w-auto">
                Começar {DIAS_DE_TESTE} dias grátis
              </Link>
              <p className="mt-3 text-[15px] text-balance text-suave">Depois, a partir de {menorPreco} por mês. Cancele quando quiser.</p>
            </div>
          </div>

          {/* O dia da família, como no app: todo mundo postou. Falta a foto de quem está lendo. */}
          <div className="mt-8 grid grid-cols-2 gap-1.5 overflow-hidden rounded-3xl md:mt-10 md:h-[clamp(27rem,58svh,37rem)] md:grid-cols-4 md:grid-rows-2 md:gap-2 md:rounded-folha">
            {HOJE.map(({ foto, nome, tempo, atividade, alt, foco }, i) => (
              <figure
                key={nome}
                className={`relative overflow-hidden md:aspect-auto ${i === 0 ? "col-span-2 aspect-5/4 md:row-span-2" : "aspect-square"}`}
              >
                <Image
                  src={foto}
                  alt={alt}
                  fill
                  preload={i === 0}
                  placeholder="blur"
                  sizes={i === 0 ? "(min-width: 48rem) 36rem, 100vw" : "(min-width: 48rem) 18rem, 50vw"}
                  className={`object-cover ${foco}`}
                />
                <figcaption className="pilula absolute top-3 left-3 h-8 whitespace-nowrap lg:top-4 lg:left-4 lg:h-9 lg:px-3.5 lg:text-[15px]">
                  <IconeAtividade atividade={atividade} className="size-[18px]" /> {nome} · {tempo}
                </figcaption>
              </figure>
            ))}
            <Link
              href={LINK_PADRAO}
              className="group relative flex aspect-square flex-col items-center justify-center gap-2 bg-marca p-4 text-center text-marca-texto transition-colors duration-200 hover:bg-marca-2 focus-visible:outline-offset-[-6px] focus-visible:outline-marca-texto md:aspect-auto"
            >
              <span className="absolute inset-2.5 rounded-2xl border-2 border-dashed border-current opacity-55 md:inset-3.5" aria-hidden />
              <Camera className="size-8 transition-transform duration-200 ease-suave group-hover:scale-110 md:size-9" strokeWidth={1.8} aria-hidden />
              <span className="text-xl leading-6 font-bold tracking-[-0.02em] md:text-2xl md:leading-7">Falta a sua</span>
            </Link>
          </div>
        </section>

        <section aria-label="Garantias" className={`${COLUNA} py-10 md:py-14`}>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-7 lg:grid-cols-4">
            {GARANTIAS.map(({ Icone, titulo, texto }) => (
              <li key={titulo} className="gap-4 sm:flex">
                <Icone className="size-7 shrink-0 max-sm:mb-2.5" strokeWidth={1.6} aria-hidden />
                <p className="leading-6">
                  <span className="block font-semibold">{titulo}</span>
                  <span className="block text-[15px] text-balance text-suave">{texto}</span>
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className={`${COLUNA} ${SECAO} grid items-center gap-10 md:grid-cols-2 md:gap-16 lg:gap-24`}>
          <div>
            <h2 className={TITULO}>Sozinho, a preguiça sempre ganha.</h2>
            <p className={`mt-5 ${TEXTO}`}>
              Você já pagou academia, já baixou aplicativo, já comprou tênis. O que falta não é informação: é alguém esperando a sua foto
              hoje.
            </p>
            <p className={`mt-4 ${TEXTO}`}>
              Quando a família inteira vê quem apareceu, treinar deixa de ser promessa e vira compromisso.
            </p>
          </div>
          <ul aria-label="Conversa de exemplo no grupo da família" className="space-y-3 rounded-folha bg-superficie-2 p-5 md:p-8">
            {DESCULPAS.map(({ nome, rosto, texto }) => (
              <li key={texto} className="flex items-end gap-2.5">
                <Rosto rosto={rosto} nome={nome} tamanho={36} />
                <p className="rounded-3xl rounded-bl-md bg-superficie px-4 py-2.5">
                  <span className="block text-[13px] leading-4 font-semibold text-suave">{nome}</span>
                  <span className="text-lg leading-7">{texto}</span>
                </p>
              </li>
            ))}
            <li className="ml-auto w-fit rounded-3xl rounded-br-md bg-marca px-4 py-2.5 text-marca-texto">
              <span className="block text-[13px] leading-4 font-semibold">Você</span>
              <span className="text-lg leading-7">Amanhã eu compenso.</span>
            </li>
            <li className="flex items-end gap-2.5 pt-1">
              <Rosto rosto={rostoVo} nome="Vó" tamanho={36} />
              <div className="w-full max-w-68 overflow-hidden rounded-3xl rounded-bl-md bg-superficie p-1.5">
                <div className="relative aspect-4/3 overflow-hidden rounded-[1.2rem]">
                  <Image src={fotoCorrida} alt="A foto da corrida da vó" fill sizes="272px" placeholder="blur" className="-scale-x-100 object-cover object-[30%_40%]" />
                </div>
                <p className="px-2.5 pt-2 pb-1.5">
                  <span className="block text-[13px] leading-4 font-semibold text-marca-forte">Vó</span>
                  <span className="text-lg leading-7">Já fui. Quem vem amanhã?</span>
                </p>
              </div>
            </li>
          </ul>
        </section>

        <section id="como-funciona" className="mx-auto max-w-[80rem] py-8 md:px-5">
          <div className="overflow-hidden bg-marca-suave md:grid md:grid-cols-[1.15fr_1fr] md:rounded-folha">
            <div className="px-5 pt-14 md:py-20 md:pl-14 lg:pl-20">
              <h2 className={TITULO}>Três passos. Nenhuma planilha.</h2>
              <ol className="mt-8 divide-y divide-marca/20 md:mt-10">
                {PASSOS.map(({ Icone, titulo, texto }) => (
                  <li key={titulo} className="flex gap-4 py-6 first:pt-0 last:pb-0 md:gap-5">
                    <Icone className="size-7 shrink-0 text-marca-forte" strokeWidth={1.7} aria-hidden />
                    <div>
                      <h3 className="text-xl leading-7 font-semibold tracking-[-0.015em]">{titulo}</h3>
                      <p className="mt-1 text-pretty md:text-lg md:leading-7">{texto}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="relative mt-12 h-[30rem] md:mt-0 md:h-auto md:min-h-[38rem]">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 md:top-16">
                <TelaDoApp />
              </div>
            </div>
          </div>
        </section>

        <section className={`${COLUNA} ${SECAO} group`}>
          <div className="grid items-center gap-10 md:grid-cols-[1.1fr_1fr] md:gap-16 lg:gap-20">
            <div className="md:order-last">
              <h2 className={TITULO}>Curioso? Então vai treinar.</h2>
              <p className={`mt-5 ${TEXTO}`}>
                É a Surpresa do dia: as fotos de hoje ficam borradas até você postar a sua. A curiosidade tira do sofá quem nenhum lembrete
                tirou.
              </p>
              <input id="postar" type="checkbox" aria-label="Revelar as fotos do dia" className="peer sr-only" />
              <label
                htmlFor="postar"
                className="btn-primario mt-7 cursor-pointer px-7 group-has-checked:hidden peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-texto"
              >
                <Camera className="size-5" aria-hidden /> Experimente: postar minha foto
              </label>
              <label
                htmlFor="postar"
                className="btn-suave mt-7 hidden cursor-pointer px-7 group-has-checked:inline-flex peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-texto"
              >
                <Check className="size-5" aria-hidden /> Foto liberada. Esconder de novo
              </label>
            </div>
            <div className="relative grid aspect-square grid-cols-2 grid-rows-2 gap-1.5 overflow-hidden rounded-folha md:aspect-5/4">
              {FOTOS_DA_SURPRESA.map(({ foto, nome, treino, foco }, i) => (
                <figure key={nome} className={`relative overflow-hidden ${i === 0 ? "row-span-2" : ""}`}>
                  <Image
                    src={foto}
                    alt=""
                    fill
                    sizes="(min-width: 48rem) 20rem, 50vw"
                    className={`scale-115 object-cover blur-xl transition-[filter,scale] duration-500 ease-suave group-has-checked:scale-100 group-has-checked:blur-none ${foco}`}
                  />
                  <figcaption className="absolute inset-x-0 top-0 bg-linear-to-b from-black/60 to-transparent p-4 pb-10 leading-5 text-white">
                    <span className="block font-semibold">{nome}</span>
                    <span className="text-sm">{treino}</span>
                  </figcaption>
                </figure>
              ))}
              <span className="absolute inset-x-0 bottom-6 flex justify-center transition-[opacity,translate] duration-300 group-has-checked:translate-y-4 group-has-checked:opacity-0">
                <span className="pilula h-12 px-5 text-base">
                  <Lock className="size-[18px]" aria-hidden /> Poste a sua para ver
                </span>
              </span>
            </div>
          </div>
        </section>

        <section aria-labelledby="titulo-fita" className={SECAO}>
          <div className={COLUNA}>
            <h2 id="titulo-fita" className={`max-w-[46rem] ${TITULO}`}>
              Dias seguidos viram uma fita. Ninguém quer cortar a sua.
            </h2>
            <p className={`mt-5 max-w-[38rem] ${TEXTO}`}>Treinou hoje? A fita cresce. Faltou? Ela corta, e a família inteira vê.</p>
          </div>
          <div className="mt-10 md:mt-14">
            <MesDaFamilia colunas={MES.slice(-14)} className="md:hidden" />
            <MesDaFamilia colunas={MES} className="hidden md:block" />
          </div>
          <p className={`${COLUNA} mt-6 text-[15px] text-suave`}>Exemplo de uma família de quatro.</p>
        </section>

        <section id="desafios" className={`${COLUNA} ${SECAO} -scroll-mt-8 grid items-center gap-10 md:grid-cols-2 md:gap-16 lg:gap-20`}>
          <div>
            <h2 className={TITULO}>Valendo a louça, o churrasco ou a sobremesa.</h2>
            <p className={`mt-5 ${TEXTO}`}>
              Escolha a data e o prêmio. Vence quem treinar em mais dias, então a vó que caminha todo dia ganha de quem foi uma vez na
              semana. É justo, é simples e rende assunto no almoço.
            </p>
            <ul className="mt-7 space-y-3.5 text-lg">
              {["Placar calculado sozinho, sem ninguém anotar", "Empate divide o prêmio", "Aviso no celular quando o desafio começa e termina"].map(
                (texto) => (
                  <li key={texto} className="flex items-start gap-3">
                    <Check className="mt-0.5 size-6 shrink-0 text-marca-forte" strokeWidth={2.2} aria-hidden /> {texto}
                  </li>
                ),
              )}
            </ul>
          </div>
          <div className="relative pb-24 md:pb-20">
            <div className="relative aspect-4/3 overflow-hidden rounded-folha">
              <Image
                src={fotoComemoracao}
                alt="Duas mulheres comemorando de braços abertos depois de uma corrida ao ar livre"
                fill
                sizes="(min-width: 48rem) 34rem, 100vw"
                placeholder="blur"
                className="object-cover"
              />
            </div>
            <div className="absolute inset-x-4 bottom-0 rounded-3xl bg-superficie p-5 shadow-3 sm:inset-x-8 sm:p-6">
              <h3 className="text-lg leading-6 font-semibold tracking-[-0.01em]">Quem perder lava a louça</h3>
              <div className="mt-2 grid grid-cols-[1.75rem_minmax(5rem,1fr)_minmax(0,13rem)_1.25rem] items-center gap-x-2">
                <span className="col-start-3">
                  <DiasDaSemana colunas={SEMANA} hoje={SEMANA[6]} />
                </span>
              </div>
              <ul aria-label="Placar de exemplo">
                {PLACAR.map(({ nome, rosto, posicao, dias }, i) => (
                  <li key={nome} className="grid min-h-10 grid-cols-[1.75rem_minmax(5rem,1fr)_minmax(0,13rem)_1.25rem] items-center gap-x-2">
                    <span className={`text-[15px] font-semibold ${i === 0 ? "text-marca-forte" : "text-suave"}`}>{posicao}</span>
                    <span className="flex items-center gap-2">
                      <Rosto rosto={rosto} nome={nome} tamanho={28} /> {nome}
                    </span>
                    <Fita dias={dias} colunas={SEMANA} hoje={SEMANA[6]} />
                    <span className="text-right text-lg font-bold tabular-nums">
                      {dias.size}
                      <span className="sr-only"> dias</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[96rem] py-8 md:px-5">
          <div className="relative isolate flex min-h-[min(78svh,44rem)] items-end overflow-hidden bg-floresta text-white md:rounded-folha">
            <Image
              src={fotoDomingo}
              alt="Família rindo em volta de uma mesa de almoço ao ar livre"
              fill
              sizes="100vw"
              placeholder="blur"
              className="-z-10 object-cover object-[86%_center] md:object-center"
            />
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/85 via-black/45 to-transparent" />
            <div className={`${COLUNA} py-10 md:py-16`}>
              <h2 className="max-w-[56rem] text-[clamp(2.4rem,10vw,3.2rem)] leading-none font-bold tracking-[-0.04em] text-balance md:text-[clamp(3.5rem,6vw,5rem)]">
                No domingo, o placar vai para a mesa do almoço.
              </h2>
              <p className="mt-5 max-w-[38rem] text-lg leading-7 text-pretty md:text-xl md:leading-8">
                No fim, não é sobre a foto. É sobre a família inteira se cuidando junto, e ter mais anos para sentar nessa mesa.
              </p>
            </div>
          </div>
        </section>

        <section className={`${COLUNA} ${SECAO}`}>
          <h2 className={`max-w-[44rem] ${TITULO}`}>
            Não é para atleta. <span className="block">É para quem você ama.</span>
          </h2>
          <div className="mt-10 grid gap-10 md:mt-12 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
            <article>
              <div className="relative aspect-4/3 overflow-hidden rounded-folha lg:aspect-[16/11]">
                <Image src={longe.foto} alt="" fill sizes="(min-width: 64rem) 40rem, 100vw" placeholder="blur" className="object-cover" />
              </div>
              <h3 className="mt-5 text-2xl leading-8 font-semibold tracking-[-0.02em]">{longe.titulo}</h3>
              <p className="mt-1 max-w-[34rem] text-lg leading-7 text-pretty text-suave">{longe.texto}</p>
            </article>
            <div className="grid gap-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-1 lg:content-between lg:gap-8">
              {outrosPublicos.map(({ foto, titulo, texto }) => (
                <article key={titulo} className="lg:grid lg:grid-cols-[minmax(0,14.5rem)_minmax(0,1fr)] lg:items-center lg:gap-6">
                  <div className="relative aspect-4/3 overflow-hidden rounded-3xl lg:aspect-square">
                    <Image src={foto} alt="" fill sizes="(min-width: 64rem) 15rem, (min-width: 40rem) 50vw, 100vw" placeholder="blur" className="object-cover" />
                  </div>
                  <div className="max-lg:mt-4">
                    <h3 className="text-xl leading-7 font-semibold tracking-[-0.015em]">{titulo}</h3>
                    <p className="mt-1 text-pretty text-suave">{texto}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`${COLUNA} ${SECAO} gap-14 lg:grid lg:grid-cols-[1.3fr_1.7fr] lg:items-start`}>
          <h2 className={`lg:sticky lg:top-28 ${TITULO}`}>
            Tudo que faz a família continuar. <span className="block">Nada que atrapalhe.</span>
          </h2>
          <ul className="mt-9 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:mt-1">
            {RECURSOS.map(({ Icone, titulo, texto }) => (
              <li key={titulo} className="flex gap-4">
                <Icone className="size-7 shrink-0" strokeWidth={1.6} aria-hidden />
                <div>
                  <h3 className="text-lg leading-7 font-semibold tracking-[-0.01em]">{titulo}</h3>
                  <p className="mt-0.5 text-pretty text-suave">{texto}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className={`${COLUNA} ${SECAO} max-w-[60rem]!`}>
          <h2 className={`md:text-center ${TITULO}`}>O grupo da família não dá conta.</h2>
          <p className={`mt-5 max-w-[36rem] md:mx-auto md:text-center md:text-balance ${TEXTO}`}>
            O “vamos treinar!” no grupo dura até a próxima figurinha. E app de treino foi feito para quem já treina.
          </p>
          <table className="mt-10 w-full table-fixed border-separate border-spacing-0 text-left md:mt-12 md:text-lg">
            <thead>
              <tr className="text-center align-bottom text-[13px] leading-4 md:text-base">
                <th scope="col" className="w-[42%] md:w-1/2">
                  <span className="sr-only">Recurso</span>
                </th>
                <th scope="col" className="rounded-t-2xl bg-marca-suave px-1 pt-4 pb-3 font-bold text-marca-forte">
                  Konstancy
                </th>
                <th scope="col" className="px-1 pb-3 font-medium text-suave">
                  Grupo no zap
                </th>
                <th scope="col" className="px-1 pb-3 font-medium text-suave">
                  App de treino
                </th>
              </tr>
            </thead>
            <tbody className="[&>tr:last-child>td:nth-child(2)]:rounded-b-2xl">
              {COMPARACAO.map(({ item, konstancy, grupo, app }) => (
                <tr key={item} className="*:border-t *:border-borda">
                  <th scope="row" className="py-4 pr-3 text-[15px] leading-5 font-medium md:py-5 md:text-lg md:leading-6">
                    {item}
                  </th>
                  <td className="bg-marca-suave py-4">
                    <Marcador sim={konstancy} destaque />
                  </td>
                  <td className="py-4">
                    <Marcador sim={grupo} />
                  </td>
                  <td className="py-4">
                    <Marcador sim={app} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section id="planos" className={`${COLUNA} ${SECAO} -scroll-mt-8`}>
          <h2 className={`md:text-center ${TITULO}`}>Um paga. A família inteira treina.</h2>
          <p className={`mt-5 max-w-[38rem] md:mx-auto md:text-center md:text-balance ${TEXTO}`}>
            No plano Família, seis pessoas treinam juntas por menos de um cafezinho cada uma, por mês inteiro. Sem fidelidade e sem taxa
            de adesão.
          </p>
          <div className="mt-10 grid gap-5 md:mt-14 lg:grid-cols-3">
            {PLANOS.map((plano) => (
              <CartaoDePlano key={plano.id} plano={plano} />
            ))}
          </div>
          <p className="mt-10 text-center text-[15px] text-pretty text-suave">
            Pagamento seguro com cartão de crédito pela Stripe. Troque de plano ou cancele pelo app, a qualquer momento.
          </p>
        </section>

        <section id="perguntas" className={`${COLUNA} ${SECAO} -scroll-mt-8 gap-20 lg:grid lg:grid-cols-[1fr_1.7fr] lg:items-start`}>
          <h2 className={`lg:sticky lg:top-28 ${TITULO}`}>Perguntas frequentes</h2>
          <div className="mt-8 divide-y divide-borda border-y border-borda lg:mt-1">
            {PERGUNTAS.map(({ p, r }) => (
              <details key={p} className="group/faq">
                <summary className="flex min-h-16 list-none items-center justify-between gap-4 py-4 text-lg leading-6 font-semibold">
                  {p}
                  <ChevronDown className="size-5 shrink-0 text-suave transition-transform duration-200 group-open/faq:rotate-180" aria-hidden />
                </summary>
                <p className="max-w-[40rem] pb-6 text-lg leading-7 text-pretty text-suave">{r}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[96rem] md:px-5 md:pb-5">
          <div className="relative isolate flex min-h-[min(84svh,48rem)] items-end overflow-hidden bg-floresta text-center text-white md:rounded-folha">
            <Image src={fotoFinal} alt="" fill sizes="100vw" placeholder="blur" className="-z-10 object-cover object-[50%_35%]" />
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/85 via-black/40 to-transparent" />
            <div className={`${COLUNA} py-14 md:py-20`}>
              <h2 className="text-[clamp(2.6rem,11.5vw,3.5rem)] leading-[0.98] font-bold tracking-[-0.045em] text-balance md:text-[clamp(4rem,6.6vw,5.5rem)]">
                Amanhã a vó treina de novo. <span className="block text-menta">Vai deixar ela sozinha?</span>
              </h2>
              <p className="mt-5 text-lg md:text-xl">Chame a família hoje. Os primeiros {DIAS_DE_TESTE} dias são por nossa conta.</p>
              <Link href={LINK_PADRAO} className="btn mt-8 min-h-14 bg-white px-9 text-[17px] text-tinta hover:bg-superficie-2">
                Começar agora
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className={`${COLUNA} py-10 text-[15px] text-suave`}>
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p>© {new Date().getFullYear()} Konstancy</p>
          <nav aria-label="Rodapé" className="flex flex-wrap justify-center gap-x-6">
            <Link href="/termos" className="inline-flex min-h-11 items-center hover:underline">
              Termos de uso
            </Link>
            <Link href="/privacidade" className="inline-flex min-h-11 items-center hover:underline">
              Privacidade
            </Link>
            {contato && (
              <a href={`mailto:${contato}`} className="inline-flex min-h-11 items-center hover:underline">
                {contato}
              </a>
            )}
          </nav>
        </div>
        <p className="mt-3 text-center text-sm md:text-left">Fotos de banco de imagens (Pexels). Pessoas e histórias ilustrativas.</p>
      </footer>

      <aside aria-label="Testar grátis" className="subir-ao-rolar fixed inset-x-0 bottom-0 z-10 flex items-center gap-4 border-t border-borda bg-fundo px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
        <p className="min-w-0 flex-1 text-[15px] leading-5">
          <span className="block font-semibold">{DIAS_DE_TESTE} dias grátis</span>
          <span className="text-sm text-suave">Cancele quando quiser</span>
        </p>
        <Link href={LINK_PADRAO} className="btn-primario px-7">
          Começar
        </Link>
      </aside>
    </div>
  );
}
