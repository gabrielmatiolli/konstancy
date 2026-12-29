import Link from "next/link";
import { ChevronRight, CreditCard, LogOut, Pencil, UserPen, Users } from "lucide-react";
import { formatarTelefone } from "@/lib/telefone";
import { prisma } from "@/lib/prisma";
import { exigirFamilia } from "@/lib/familia";
import { planoPorId } from "@/lib/planos";
import { deDate, hoje, somarDias } from "@/lib/datas";
import { sair } from "@/acoes/auth";
import { Avatar } from "@/componentes/Avatar";
import { AtivarNotificacoes } from "@/componentes/AtivarNotificacoes";
import { CalendarioDeTreinos } from "@/componentes/CalendarioDeTreinos";
import { InstalarApp } from "@/componentes/InstalarApp";

export const metadata = { title: "Perfil" };

export default async function PaginaPerfil() {
  const { usuario, familia, assinatura } = await exigirFamilia();

  const [dias, total] = await Promise.all([
    prisma.checkin.groupBy({
      by: ["dia"],
      where: { usuarioId: usuario.id, familiaId: familia.id },
      orderBy: { dia: "desc" },
    }),
    prisma.checkin.count({ where: { usuarioId: usuario.id, familiaId: familia.id } }),
  ]);
  const conjunto = new Set(dias.map((d) => deDate(d.dia)));
  const dia = hoje();

  let sequencia = 0;
  for (let d = conjunto.has(dia) ? dia : somarDias(dia, -1); conjunto.has(d); d = somarDias(d, -1)) sequencia++;

  const numeros = [
    { valor: sequencia, rotulo: sequencia === 1 ? "dia seguido" : "dias seguidos" },
    { valor: conjunto.size, rotulo: conjunto.size === 1 ? "dia ativo" : "dias ativos" },
    { valor: total, rotulo: total === 1 ? "check-in" : "check-ins" },
  ];

  return (
    // No celular: cartão, calendário, avisos e conta. Em telas maiores, cartão e conta à esquerda.
    <div className="grid grid-cols-1 gap-y-10 md:grid-cols-[19rem_minmax(0,1fr)] md:grid-rows-[auto_1fr] md:gap-x-10 md:gap-y-6 lg:grid-cols-[25rem_minmax(0,1fr)] lg:gap-x-20">
      <section className="flex items-center gap-4 rounded-3xl bg-superficie p-6 shadow-3">
        <div className="min-w-0 flex-1 text-center">
          <Link
            href="/perfil/editar"
            aria-label="Editar perfil e foto"
            className="relative inline-flex rounded-full transition-transform duration-200 ease-suave hover:scale-[1.02] active:scale-95"
          >
            <Avatar usuario={usuario} tamanho={112} />
            <span className="absolute right-0 bottom-0 grid size-9 place-items-center rounded-full border-2 border-superficie bg-marca text-marca-texto">
              <Pencil className="size-4" aria-hidden />
            </span>
          </Link>
          <h1 className="mt-3 text-2xl leading-7 font-bold tracking-[-0.02em] text-balance wrap-anywhere">{usuario.nome}</h1>
          <p className="mt-0.5 truncate text-[15px] text-suave">{familia.nome}</p>
        </div>
        <dl className="w-28 shrink-0 divide-y divide-borda">
          {numeros.map(({ valor, rotulo }) => (
            <div key={rotulo} className="flex flex-col-reverse py-3 first:pt-0 last:pb-0">
              <dt className="text-sm text-suave">{rotulo}</dt>
              <dd className="text-[26px] leading-7 font-bold tracking-[-0.02em] tabular-nums">{valor}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="space-y-10 md:col-start-2 md:row-span-2 md:row-start-1">
        <CalendarioDeTreinos dias={conjunto} hoje={dia} />
        <div className="max-w-xl space-y-4">
          <AtivarNotificacoes />
          <InstalarApp />
        </div>
      </div>

      <nav aria-label="Conta" className="-my-3 divide-y divide-borda md:my-0">
        <Linha
          href="/perfil/editar"
          icone={<UserPen />}
          titulo="Editar perfil"
          detalhe={[usuario.email, usuario.telefone && formatarTelefone(usuario.telefone)].filter(Boolean).join(" · ")}
          aviso={usuario.emailVerificado ? undefined : "E-mail não confirmado"}
        />
        <Linha href="/familia" icone={<Users />} titulo="Família" detalhe="Pessoas, convite e ajustes" />
        {assinatura && (
          <Linha href="/assinatura" icone={<CreditCard />} titulo="Assinatura" detalhe={`Plano ${planoPorId(assinatura.plano)?.nome}`} />
        )}
        <form action={sair}>
          <button className="flex min-h-16 w-full items-center gap-4 text-left font-semibold hover:underline">
            <LogOut className="size-6" strokeWidth={1.7} aria-hidden /> Sair da conta
          </button>
        </form>
      </nav>
    </div>
  );
}

function Linha({
  href,
  icone,
  titulo,
  detalhe,
  aviso,
}: {
  href: string;
  icone: React.ReactNode;
  titulo: string;
  detalhe: string;
  /** Pendência: ponto vermelho com esta descrição. */
  aviso?: string;
}) {
  return (
    <Link href={href} className="group flex min-h-18 items-center gap-4 py-3">
      <span className="shrink-0 [&>svg]:size-6 [&>svg]:stroke-[1.7]" aria-hidden>
        {icone}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold group-hover:underline">{titulo}</span>
        <span className="block truncate text-[15px] text-suave">{detalhe}</span>
      </span>
      {aviso && <span className="size-2.5 shrink-0 rounded-full bg-perigo" role="img" aria-label={aviso} />}
      <ChevronRight className="size-5 shrink-0 text-suave" aria-hidden />
    </Link>
  );
}
