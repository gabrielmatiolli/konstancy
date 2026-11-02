import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Bell,
  CalendarCheck,
  Camera,
  Check,
  EyeOff,
  Flame,
  Heart,
  Lock,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  Trophy,
  Users,
  Wallet,
  X,
} from "lucide-react";
import { Marca } from "@/componentes/Marca";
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

const LINK_PADRAO = "/cadastro?plano=FAMILIA";
const menorPreco = formatarPreco(Math.min(...PLANOS.map((p) => p.precoCentavos)));
const TITULO_SECAO = "text-[clamp(2.1rem,6.5vw,3.5rem)] leading-[1.04] font-light tracking-[-0.025em]";

const ROSTOS = [
  { nome: "Vó", feito: true },
  { nome: "Pai", feito: true },
  { nome: "Lu", feito: true },
  { nome: "Você", feito: false },
];

/** Reprodução da tela inicial do app. */
function TelaDoApp() {
  return (
    <div
      role="img"
      aria-label="Tela do app: três de quatro pessoas da família já treinaram hoje, e a foto da vó está borrada até você postar a sua"
      className="relative mx-auto w-[272px] rounded-[2.6rem] border-[7px] border-[#03120c] bg-[#f4f7f5] text-[#0b1f17]"
    >
      <div className="overflow-hidden rounded-[2.1rem]">
        <div className="bg-[#08372a] px-4 pt-7 pb-4 text-white">
          <p className="text-[10px] font-semibold tracking-[0.14em] text-[#bfe3d1] uppercase">Hoje</p>
          <p className="text-[34px] leading-none font-extralight tracking-tight">
            3/4 <span className="text-sm font-light text-[#bfe3d1]">treinaram</span>
          </p>
          <div className="mt-3 flex justify-between">
            {ROSTOS.map((r) => (
              <span key={r.nome} className="flex flex-col items-center gap-1 text-[10px]">
                <span
                  className={`grid size-10 place-items-center rounded-full border-2 text-xs font-normal ${
                    r.feito ? "border-[#12b76a] bg-[#0e4a37]" : "border-dashed border-[#bfe3d1]/60"
                  }`}
                >
                  {r.feito ? <Check className="size-4 text-[#12b76a]" /> : "?"}
                </span>
                {r.nome}
              </span>
            ))}
          </div>
        </div>
        <div className="p-3">
          <div className="overflow-hidden rounded-2xl border border-[#e0e7e3] bg-white">
            <p className="flex items-center gap-2 px-3 py-2 text-xs font-normal">
              <span className="size-6 rounded-full bg-[#dcf5e8]" /> Vó · 6h12
            </p>
            <div className="relative h-36 overflow-hidden">
              <Image src={fotoCaminhada} alt="" fill sizes="260px" className="scale-110 object-cover blur-md" />
              <span className="absolute inset-0 grid place-items-center">
                <span className="flex items-center gap-1 rounded-lg bg-[#0b1f17]/75 px-2.5 py-1.5 text-[11px] font-normal text-white">
                  <Lock className="size-3" /> Poste a sua para ver
                </span>
              </span>
            </div>
            <p className="flex items-center gap-3 px-3 py-2 text-xs text-[#5a6b63]">
              <Heart className="size-4" /> 3 <MessageCircle className="size-4" /> 2
            </p>
          </div>
          <span className="mt-2 flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[#12b76a] text-sm font-medium">
            <Camera className="size-4" /> Fazer check-in
          </span>
        </div>
      </div>
    </div>
  );
}

/** Notificação flutuante sobre a foto do hero. */
function Aviso({ Icone, titulo, texto, className }: { Icone: typeof Bell; titulo: string; texto: string; className: string }) {
  return (
    <div aria-hidden className={`absolute flex items-center gap-3 rounded-2xl bg-white px-3.5 py-2.5 text-[#0b1f17] ${className}`}>
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#dcf5e8] text-[#0a6b44]">
        <Icone className="size-5" />
      </span>
      <span className="leading-tight">
        <span className="block text-sm font-medium whitespace-nowrap">{titulo}</span>
        <span className="block text-xs whitespace-nowrap text-[#5a6b63]">{texto}</span>
      </span>
    </div>
  );
}

const DESCULPAS = ["“Segunda eu começo.”", "“Hoje choveu.”", "“Tô sem tempo.”", "“Amanhã eu compenso.”"];

const PASSOS = [
  {
    titulo: "Crie a família",
    texto: `Escolha o plano e use ${DIAS_DE_TESTE} dias de graça. Em dois minutos está pronto, e só você assina.`,
  },
  {
    titulo: "Chame no WhatsApp",
    texto: "Mande o link de convite no grupo. Quem clica cria a conta e cai direto na família, sem pagar nada.",
  },
  {
    titulo: "Uma foto por dia",
    texto: "Treinou? Tira a foto e posta. Academia, corrida, caminhada na praça ou dança na sala: tudo vale.",
  },
];

const FOTOS_DO_DIA = [
  { foto: fotoCaminhada, nome: "Vó", legenda: "Caminhada no parque" },
  { foto: fotoFlexao, nome: "Pai", legenda: "Flexão com peso extra" },
  { foto: fotoCasal, nome: "Lu e Rafa", legenda: "5 km antes do trabalho" },
  { foto: fotoCriancas, nome: "Primos", legenda: "Futebol no gramado" },
];

const PLACAR = [
  { nome: "Vó", dias: 6 },
  { nome: "Pai", dias: 5 },
  { nome: "Lu", dias: 5 },
  { nome: "Você", dias: 2 },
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
  { Icone: Flame, titulo: "Sequência de dias", texto: "Cada dia seguido aumenta o número, e ninguém quer ver ele zerar." },
  { Icone: BarChart3, titulo: "Painel da família", texto: "Quem treinou em cada dia, em uma grade de 7, 14 ou 30 dias." },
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

const GARANTIAS = [
  { Icone: CalendarCheck, titulo: `${DIAS_DE_TESTE} dias grátis`, texto: "Cancele antes e não paga nada." },
  { Icone: Wallet, titulo: "Sem fidelidade", texto: "Cancele pelo app, quando quiser." },
  { Icone: Users, titulo: "Só um paga", texto: "O resto da família entra de graça." },
  { Icone: ShieldCheck, titulo: "Fotos privadas", texto: "Só quem está na família vê." },
];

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

function Marcador({ sim, destaque = false }: { sim: boolean; destaque?: boolean }) {
  if (!sim) return <X role="img" aria-label="Não" className="mx-auto size-5 text-suave/60" />;
  return <Check role="img" aria-label="Sim" className={`mx-auto size-5 ${destaque ? "text-marca-forte" : "text-suave"}`} />;
}

function CartaoDePlano({ plano }: { plano: Plano }) {
  const desafios = plano.desafios === null ? "Desafios sem limite" : `${plano.desafios} ${plano.desafios === 1 ? "desafio" : "desafios"} ao mesmo tempo`;
  const recursos = [`Até ${plano.membros} pessoas`, desafios, "Check-ins e fotos sem limite", "Painel, sequência e avisos no celular"];
  return (
    <article
      className={`relative flex flex-col overflow-hidden rounded-3xl ${
        plano.destaque ? "bg-floresta text-white ring-2 ring-marca lg:-my-4" : "border border-borda bg-superficie"
      }`}
    >
      <div className="relative aspect-[16/9]">
        <Image src={FOTO_DO_PLANO[plano.id]} alt="" fill sizes="(min-width: 1024px) 380px, 100vw" placeholder="blur" className="object-cover" />
        {plano.destaque && (
          <span className="absolute top-3 left-3 rounded-lg bg-marca px-3 py-1 text-xs font-semibold text-[#0b1f17]">Recomendado</span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-normal">{plano.nome}</h3>
        <p className={`text-sm ${plano.destaque ? "text-sobre-floresta" : "text-suave"}`}>{plano.chamada}</p>
        <p className="mt-5 text-[46px] leading-none font-extralight tracking-[-0.04em] tabular-nums">
          {formatarPreco(plano.precoCentavos)}
          <span className="text-base font-light tracking-normal">/mês</span>
        </p>
        <p className={`mt-2 text-sm font-normal ${plano.destaque ? "text-marca" : "text-marca-forte"}`}>
          Sai a {precoPorPessoa(plano)} por pessoa
        </p>
        <ul className="my-6 flex-1 space-y-2.5 text-[15px]">
          {recursos.map((r) => (
            <li key={r} className="flex items-start gap-2">
              <Check className={`mt-0.5 size-4 shrink-0 ${plano.destaque ? "text-marca" : "text-marca-forte"}`} /> {r}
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

export default function PaginaSite() {
  const contato = process.env.NEXT_PUBLIC_EMAIL_CONTATO;

  return (
    <div className="overflow-x-clip pb-20 md:pb-0">
      {/* Hero: no celular a foto fica em cima; no desktop, atrás do texto. */}
      <section className="relative isolate overflow-hidden bg-floresta text-white lg:min-h-[92svh]">
        <div className="absolute inset-x-0 top-0 -z-10 h-[56svh] lg:inset-0 lg:h-full">
          <Image
            src={fotoCorrida}
            alt="Mulher de cabelos grisalhos correndo sorrindo em um parque à beira de um lago"
            fill
            preload
            sizes="100vw"
            placeholder="blur"
            className="-scale-x-100 object-cover object-[17%_22%] lg:object-[20%_30%]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-floresta/55 via-transparent to-floresta lg:bg-gradient-to-r lg:from-floresta lg:via-floresta/80 lg:to-transparent" />
        </div>

        <header className="relative mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <span className="flex items-center gap-2.5">
            <Marca tamanho={28} fundo={false} />
            <span className="text-[22px] font-light tracking-[0.01em]">konstancy</span>
          </span>
          <nav className="flex items-center gap-1 text-[15px] font-normal">
            <a href="#planos" className="hidden min-h-11 rounded-xl bg-floresta/70 px-4 py-2.5 sm:block">
              Planos
            </a>
            <Link href="/entrar" className="min-h-11 rounded-xl bg-floresta/70 px-4 py-2.5">
              Entrar
            </Link>
          </nav>
        </header>

        <div className="relative mx-auto max-w-6xl px-5 pt-[34svh] pb-14 lg:pt-20 lg:pb-24">
          <Aviso
            Icone={Camera}
            titulo="Vó fez check-in"
            texto="Corrida · 6h12 · 40 min"
            className="surgir top-[20svh] right-5 lg:top-20 lg:right-8"
          />
          <Aviso
            Icone={Flame}
            titulo="12 dias seguidos"
            texto="Não vai quebrar agora, né?"
            className="surgir bottom-24 right-8 hidden lg:flex"
          />
          <div className="surgir max-w-2xl">
            <h1 className="text-[clamp(3.1rem,13vw,6.25rem)] leading-[0.95] font-light tracking-[-0.035em]">
              A vó já treinou hoje.
              <span className="block text-marca">E você?</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-[#e3f3ea] sm:text-xl">
              O Konstancy é o check-in diário da sua família. Cada um posta a foto do treino, todo mundo vê quem apareceu, e
              fica bem difícil inventar desculpa.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href={LINK_PADRAO} className="btn-primario min-h-14 shrink-0 px-7 text-[17px] whitespace-nowrap">
                Começar {DIAS_DE_TESTE} dias grátis <ArrowRight className="size-5" />
              </Link>
              <p className="text-sm text-[#e3f3ea]">A partir de {menorPreco}/mês para a família. Cancele quando quiser.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-borda bg-superficie">
        <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-5 px-5 py-7 md:grid-cols-4">
          {GARANTIAS.map(({ Icone, titulo, texto }) => (
            <li key={titulo} className="flex items-start gap-3">
              <Icone className="mt-0.5 size-5 shrink-0 text-marca-forte" />
              <span className="leading-tight">
                <span className="block font-normal">{titulo}</span>
                <span className="text-sm text-suave">{texto}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2 md:py-28">
        <div>
          <p className="subtitulo">O problema</p>
          <h2 className={`mt-2 ${TITULO_SECAO}`}>Sozinho, a preguiça sempre ganha.</h2>
          <p className="mt-5 text-lg text-suave">
            Você sabe o que precisa fazer. Já pagou academia, já baixou aplicativo, já comprou tênis. O que falta não é
            informação: é alguém esperando a sua foto hoje.
          </p>
          <p className="mt-4 text-lg text-suave">
            Quando a família inteira vê quem apareceu, treinar deixa de ser promessa e vira compromisso. E ninguém quer ser o
            único quadradinho vazio da semana.
          </p>
        </div>
        <ul aria-label="Desculpas conhecidas" className="grid gap-3">
          {DESCULPAS.map((desculpa, i) => (
            <li
              key={desculpa}
              className={`flex items-center justify-between gap-4 rounded-2xl border border-borda bg-superficie px-5 py-4 text-[clamp(1.2rem,4vw,1.6rem)] font-light ${
                i % 2 ? "md:ml-10" : "md:mr-10"
              }`}
            >
              <span className="line-through decoration-perigo/70 decoration-2">{desculpa}</span>
              <X className="size-5 shrink-0 text-perigo" />
            </li>
          ))}
        </ul>
      </section>

      <section id="como-funciona" className="bg-floresta text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-[1.2fr_1fr] md:py-28">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-sobre-floresta uppercase">Como funciona</p>
            <h2 className={`mt-2 ${TITULO_SECAO}`}>Três passos. Nenhuma planilha.</h2>
            <ol className="mt-10 space-y-7">
              {PASSOS.map(({ titulo, texto }, i) => (
                <li key={titulo} className="flex gap-5">
                  <span className="w-10 shrink-0 text-5xl leading-none font-extralight text-marca tabular-nums">{i + 1}</span>
                  <span>
                    <span className="block text-xl font-normal">{titulo}</span>
                    <span className="mt-1 block text-sobre-floresta">{texto}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <TelaDoApp />
        </div>
      </section>

      <section className="group bg-superficie-2">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-[1fr_1.2fr] md:py-28">
          <div>
            <p className="subtitulo">Surpresa do dia</p>
            <h2 className={`mt-2 ${TITULO_SECAO}`}>Curioso? Então vai treinar.</h2>
            <p className="mt-5 max-w-md text-lg text-suave">
              As fotos de hoje ficam borradas até você postar a sua. É impossível não querer saber o que a família aprontou, e a
              curiosidade tira do sofá quem nenhum lembrete tirou.
            </p>
            <input id="postar" type="checkbox" aria-label="Revelar as fotos do dia" className="sr-only" />
            <label htmlFor="postar" className="btn-primario mt-6 cursor-pointer px-6 group-has-checked:hidden">
              <Camera className="size-5" /> Experimente: postar minha foto
            </label>
            <label htmlFor="postar" className="btn-suave mt-6 hidden cursor-pointer bg-superficie px-6 group-has-checked:inline-flex">
              <Check className="size-5 text-marca-forte" /> Pronto, foto liberada! Esconder de novo
            </label>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {FOTOS_DO_DIA.map(({ foto, nome, legenda }) => (
              <figure key={nome} className="overflow-hidden rounded-2xl bg-superficie">
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={foto}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 300px, 50vw"
                    className="scale-110 object-cover blur-xl transition-[filter,transform] duration-500 group-has-checked:scale-100 group-has-checked:blur-none"
                  />
                  <span className="absolute inset-0 grid place-items-center transition-opacity duration-300 group-has-checked:opacity-0">
                    <Lock className="size-6 text-white" />
                  </span>
                </div>
                <figcaption className="px-3 py-2 leading-tight">
                  <span className="block text-sm font-normal">{nome}</span>
                  <span className="block truncate text-xs text-suave">{legenda}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2 md:py-28">
        <div className="relative pb-20 md:pb-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image
              src={fotoComemoracao}
              alt="Duas mulheres comemorando de braços abertos depois de uma corrida ao ar livre"
              fill
              sizes="(min-width: 768px) 560px, 100vw"
              placeholder="blur"
              className="object-cover"
            />
          </div>
          <div className="absolute inset-x-3 bottom-0 rounded-2xl bg-floresta p-4 text-white sm:inset-x-8">
            <p className="flex items-center gap-2 text-[15px] font-normal">
              <Trophy className="size-4 text-marca" /> Quem perder lava a louça
            </p>
            <ul className="mt-2 space-y-1.5">
              {PLACAR.slice(0, 3).map((p) => (
                <li key={p.nome} className="flex items-center gap-2.5 text-xs">
                  <span className="w-7">{p.nome}</span>
                  <span className="flex flex-1 gap-1">
                    {Array.from({ length: 7 }, (_, i) => (
                      <span key={i} className={`h-2.5 flex-1 rounded-sm ${i < p.dias ? "bg-marca" : "bg-floresta-2"}`} />
                    ))}
                  </span>
                  <span className="w-3 text-right tabular-nums">{p.dias}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div>
          <p className="subtitulo">Desafios</p>
          <h2 className={`mt-2 ${TITULO_SECAO}`}>Valendo a louça, o churrasco ou a sobremesa.</h2>
          <p className="mt-5 text-lg text-suave">
            Escolha a data e o prêmio. Vence quem treinar em mais dias, então a vó que caminha todo dia ganha de quem foi uma vez
            na semana. É justo, é simples e rende assunto no almoço.
          </p>
          <ul className="mt-6 space-y-3">
            {["Placar calculado sozinho, sem ninguém anotar", "Empate divide o prêmio", "Aviso no celular quando o desafio começa e termina"].map((texto) => (
              <li key={texto} className="flex items-start gap-3">
                <Check className="mt-0.5 size-5 shrink-0 text-marca-forte" /> {texto}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-floresta text-white">
        <Image
          src={fotoDomingo}
          alt="Família rindo em volta de uma mesa de almoço ao ar livre"
          fill
          sizes="100vw"
          placeholder="blur"
          className="-z-10 object-cover object-[60%_center]"
        />
        <div className="absolute inset-0 -z-10 bg-[#04130d]/65" />
        <div className="mx-auto flex min-h-[70svh] max-w-6xl flex-col justify-end px-5 py-16">
          <h2 className="max-w-3xl text-[clamp(2.3rem,7.5vw,4.5rem)] leading-[1.02] font-light tracking-[-0.03em]">
            No domingo, o placar vai para a mesa do almoço.
          </h2>
          <p className="mt-4 max-w-xl text-lg text-[#e3f3ea]">
            No fim, não é sobre a foto. É sobre a família inteira se cuidando junto, e ter mais anos para sentar nessa mesa.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <p className="subtitulo">Para quem é</p>
        <h2 className={`mt-2 max-w-3xl ${TITULO_SECAO}`}>Não é para atleta. É para quem você ama.</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {PUBLICOS.map(({ foto, titulo, texto }) => (
            <article key={titulo} className="cartao overflow-hidden">
              <div className="relative aspect-[3/2]">
                <Image src={foto} alt="" fill sizes="(min-width: 768px) 360px, 100vw" placeholder="blur" className="object-cover" />
              </div>
              <div className="p-5">
                <h3 className="text-xl font-normal">{titulo}</h3>
                <p className="mt-1 text-suave">{texto}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-superficie-2">
        <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
          <p className="subtitulo">Por dentro do app</p>
          <h2 className={`mt-2 max-w-3xl ${TITULO_SECAO}`}>Tudo que faz a família continuar. Nada que atrapalhe.</h2>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {RECURSOS.map(({ Icone, titulo, texto }) => (
              <li key={titulo} className="cartao p-5">
                <span className="grid size-11 place-items-center rounded-xl bg-marca-suave text-marca-forte">
                  <Icone className="size-5" />
                </span>
                <h3 className="mt-4 text-[17px] font-normal">{titulo}</h3>
                <p className="mt-1 text-[15px] text-suave">{texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-20 md:py-28">
        <p className="subtitulo text-center">Comparando</p>
        <h2 className={`mt-2 text-center ${TITULO_SECAO}`}>O grupo da família não dá conta.</h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-lg text-suave">
          O “vamos treinar!” no grupo dura até a próxima figurinha. E app de treino foi feito para quem já treina.
        </p>
        <div className="cartao mt-10 overflow-hidden">
          <table className="w-full table-fixed text-left text-sm sm:text-[15px]">
            <thead>
              <tr className="border-b border-borda text-center text-xs sm:text-sm">
                <th scope="col" className="w-[46%] p-3 sm:w-1/2">
                  <span className="sr-only">Recurso</span>
                </th>
                <th scope="col" className="bg-marca-suave px-0.5 py-3 text-[11px] font-medium text-marca-forte sm:p-3 sm:text-sm">Konstancy</th>
                <th scope="col" className="px-1 py-3 font-normal text-suave sm:p-3">Grupo no zap</th>
                <th scope="col" className="px-1 py-3 font-normal text-suave sm:p-3">App de treino</th>
              </tr>
            </thead>
            <tbody>
              {COMPARACAO.map(({ item, konstancy, grupo, app }) => (
                <tr key={item} className="border-b border-borda last:border-0">
                  <th scope="row" className="p-3 font-light sm:px-4">{item}</th>
                  <td className="bg-marca-suave p-3"><Marcador sim={konstancy} destaque /></td>
                  <td className="p-3"><Marcador sim={grupo} /></td>
                  <td className="p-3"><Marcador sim={app} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="planos" className="scroll-mt-6 bg-superficie-2">
        <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
          <p className="subtitulo text-center">Planos</p>
          <h2 className={`mx-auto mt-2 max-w-3xl text-center ${TITULO_SECAO}`}>Um paga. A família inteira treina.</h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-lg text-suave">
            No plano Família, seis pessoas treinam juntas por menos de um cafezinho cada uma, por mês inteiro. Sem fidelidade e
            sem taxa de adesão.
          </p>
          <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-3">
            {PLANOS.map((plano) => (
              <CartaoDePlano key={plano.id} plano={plano} />
            ))}
          </div>
          <p className="mt-10 text-center text-sm text-suave">
            Pagamento seguro com cartão de crédito pela Stripe. Troque de plano ou cancele pelo app, a qualquer momento.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-20 md:py-28">
        <h2 className={`text-center ${TITULO_SECAO}`}>Perguntas frequentes</h2>
        <div className="mt-8 space-y-2">
          {PERGUNTAS.map(({ p, r }) => (
            <details key={p} className="cartao group/faq p-4">
              <summary className="flex min-h-8 cursor-pointer list-none items-center justify-between gap-3 font-normal">
                {p}
                <span className="text-xl text-suave transition-transform group-open/faq:rotate-45" aria-hidden>
                  +
                </span>
              </summary>
              <p className="pt-2 text-suave">{r}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-floresta text-white">
        <Image src={fotoFinal} alt="" fill sizes="100vw" placeholder="blur" className="-z-10 object-cover object-[50%_35%]" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#04130d]/90 via-[#04130d]/60 to-[#04130d]/40" />
        <div className="mx-auto flex min-h-[75svh] max-w-6xl flex-col items-center justify-end px-5 py-20 text-center">
          <h2 className="text-[clamp(2.6rem,9vw,5.5rem)] leading-[0.98] font-light tracking-[-0.03em]">
            Amanhã a vó treina de novo.
            <span className="block text-marca">Vai deixar ela sozinha?</span>
          </h2>
          <p className="mt-5 text-lg text-[#e3f3ea]">Chame a família hoje. Os primeiros {DIAS_DE_TESTE} dias são por nossa conta.</p>
          <Link href={LINK_PADRAO} className="btn-primario mt-8 min-h-14 px-7 text-[17px] whitespace-nowrap">
            Começar agora <ArrowRight className="size-5" />
          </Link>
        </div>
      </section>

      <footer className="mx-auto max-w-6xl px-5 py-8 text-sm text-suave">
        <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p>© {new Date().getFullYear()} Konstancy</p>
          <nav className="flex flex-wrap justify-center gap-x-5">
            <Link href="/termos" className="min-h-8">Termos de uso</Link>
            <Link href="/privacidade" className="min-h-8">Privacidade</Link>
            {contato && <a href={`mailto:${contato}`} className="min-h-8">{contato}</a>}
          </nav>
        </div>
        <p className="mt-3 text-center text-xs sm:text-left">Fotos de banco de imagens (Pexels). Pessoas e histórias ilustrativas.</p>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-10 flex items-center gap-3 border-t border-floresta-linha bg-floresta px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-white md:hidden">
        <p className="min-w-0 flex-1 text-sm leading-tight">
          <span className="block font-normal">{DIAS_DE_TESTE} dias grátis</span>
          <span className="text-sobre-floresta">Cancele quando quiser</span>
        </p>
        <Link href={LINK_PADRAO} className="btn-primario px-5">
          Começar
        </Link>
      </div>
    </div>
  );
}
