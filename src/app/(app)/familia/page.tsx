import Link from "next/link";
import { ChevronDown, ChevronRight } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { selecaoPessoa } from "@/lib/pessoa";
import { exigirFamilia } from "@/lib/familia";
import { planoPorId } from "@/lib/planos";
import {
  atualizarFamilia,
  entrarNaFamilia,
  gerarNovoConvite,
  removerMembro,
  sairDaFamilia,
  tornarAdmin,
  trocarFamiliaAtiva,
} from "@/acoes/familia";
import { Avatar } from "@/componentes/Avatar";
import { BotaoConfirmar } from "@/componentes/BotaoConfirmar";
import { Campo } from "@/componentes/Campo";
import { CompartilharConvite } from "@/componentes/CompartilharConvite";
import { Formulario } from "@/componentes/Formulario";
import { Interruptor } from "@/componentes/Interruptor";
import { Topo } from "@/componentes/Topo";

export const metadata = { title: "Família" };

export default async function PaginaFamilia() {
  const { usuario, familia, papel, assinatura } = await exigirFamilia();
  const admin = papel === "ADMIN";
  const plano = assinatura && planoPorId(assinatura.plano);

  const [membros, minhasFamilias] = await Promise.all([
    prisma.membro.findMany({
      where: { familiaId: familia.id },
      include: { usuario: { select: selecaoPessoa } },
      orderBy: { entrouEm: "asc" },
    }),
    prisma.membro.findMany({
      where: { usuarioId: usuario.id },
      include: { familia: { select: { id: true, nome: true } } },
    }),
  ]);

  const lotada = plano !== null && membros.length >= plano.membros;
  const acaoDoMembro = "link -my-2 min-h-11 text-sm";

  return (
    <>
      <Topo voltar="/perfil" titulo={familia.nome} subtitulo={`${membros.length} pessoa${membros.length === 1 ? "" : "s"}`} />

      <div className="grid grid-cols-1 gap-12 md:grid-cols-[19rem_minmax(0,1fr)] md:items-start md:gap-10 lg:grid-cols-[25rem_minmax(0,1fr)] lg:gap-20">
        <div className="space-y-4 md:sticky md:top-28">
          <section className="cartao p-5">
            <h2 className="subtitulo">{lotada ? "Família completa" : "Convide quem falta"}</h2>
            <p className="mt-1 mb-5 text-suave">
              {lotada ? "Para chamar mais gente, mude de plano." : "Mande o link no WhatsApp ou passe o código."}
            </p>
            {lotada && (
              <Link href="/assinatura" className="btn-primario mb-5 w-full">
                Ver planos
              </Link>
            )}
            <CompartilharConvite codigo={familia.codigoConvite} familia={familia.nome} className={lotada ? "btn-suave" : "btn-primario"} />
            {admin && (
              <div className="mt-2 -mb-2 text-center">
                <BotaoConfirmar
                  acao={gerarNovoConvite}
                  pergunta="Gerar um código novo?"
                  detalhe="O link e o código antigos param de funcionar."
                  textoConfirmar="Gerar"
                  perigo={false}
                  className="link min-h-11 text-[15px]"
                >
                  Gerar novo código
                </BotaoConfirmar>
              </div>
            )}
          </section>

          {plano && (
            <Link href="/assinatura" className="cartao flex min-h-18 items-center gap-4 px-5 py-4 transition-shadow duration-200 hover:shadow-2">
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">Plano {plano.nome}</span>
                <span className="block text-[15px] text-suave">
                  {membros.length} de {plano.membros} lugares ocupados
                </span>
              </span>
              <ChevronRight className="size-5 text-suave" aria-hidden />
            </Link>
          )}
        </div>

        <div className="max-w-2xl space-y-12">
          <section>
            <h2 className="subtitulo">Quem está na família</h2>
            <ul className="mt-2 divide-y divide-borda">
              {membros.map((m) => (
                <li key={m.usuarioId} className="flex items-center gap-4 py-4">
                  <Avatar usuario={m.usuario} tamanho={52} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">
                      {m.usuario.nome}
                      {m.usuarioId === usuario.id && <span className="font-normal text-suave"> (você)</span>}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-4 text-[15px]">
                      <span className="text-suave">{m.papel === "ADMIN" ? "Administra a família" : "Participa"}</span>
                      {admin && m.usuarioId !== usuario.id && (
                        <>
                          {m.papel !== "ADMIN" && (
                            <BotaoConfirmar
                              acao={tornarAdmin.bind(null, m.usuarioId)}
                              pergunta={`Tornar ${m.usuario.nome} administrador?`}
                              detalhe="Administradores mudam o nome, o convite e os membros."
                              textoConfirmar="Tornar admin"
                              perigo={false}
                              className={acaoDoMembro}
                            >
                              Tornar admin
                            </BotaoConfirmar>
                          )}
                          {m.usuarioId !== assinatura?.responsavelId && (
                            <BotaoConfirmar
                              acao={removerMembro.bind(null, m.usuarioId)}
                              pergunta={`Remover ${m.usuario.nome}?`}
                              detalhe="Os check-ins dessa pessoa continuam salvos, mas ela deixa de ver a família."
                              textoConfirmar="Remover"
                              className={acaoDoMembro}
                            >
                              Remover
                            </BotaoConfirmar>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {admin && (
            <section>
              <h2 className="subtitulo mb-5">Configurações</h2>
              <Formulario acao={atualizarFamilia} textoBotao="Salvar" mensagemOk="Salvo!" className="space-y-6">
                <Campo rotulo="Nome da família" name="nome" defaultValue={familia.nome} required maxLength={80} />
                <Interruptor
                  name="borrarAtePostar"
                  defaultChecked={familia.borrarAtePostar}
                  titulo="Surpresa do dia"
                  descricao="As fotos de hoje ficam borradas até a pessoa postar a dela."
                />
              </Formulario>
            </section>
          )}

          {minhasFamilias.length > 1 && (
            <section>
              <h2 className="subtitulo">Minhas famílias</h2>
              <ul className="mt-2 divide-y divide-borda">
                {minhasFamilias.map(({ familia: f }) => (
                  <li key={f.id} className="flex min-h-18 items-center justify-between gap-4 py-3">
                    <span className="min-w-0 truncate font-semibold">{f.nome}</span>
                    {f.id === familia.id ? (
                      <span className="text-[15px] font-semibold text-marca-forte">Aberta</span>
                    ) : (
                      <form action={trocarFamiliaAtiva.bind(null, f.id)}>
                        <button className="btn-suave min-h-11 px-5 text-[15px]">Abrir</button>
                      </form>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="border-t border-borda">
            <details className="group border-b border-borda">
              <summary className="flex min-h-16 list-none items-center justify-between font-semibold">
                Entrar em outra família
                <ChevronDown className="size-5 text-suave transition-transform duration-200 group-open:rotate-180" aria-hidden />
              </summary>
              <div className="pt-1 pb-6">
                <Formulario acao={entrarNaFamilia} textoBotao="Entrar">
                  <Campo
                    rotulo="Código de convite"
                    name="codigo"
                    required
                    autoCapitalize="characters"
                    autoComplete="off"
                    spellCheck={false}
                    className="font-semibold tracking-[0.18em] uppercase"
                  />
                </Formulario>
              </div>
            </details>

            {assinatura?.responsavelId === usuario.id ? (
              <p className="py-5 text-[15px] text-suave">Para sair da família, cancele a assinatura antes.</p>
            ) : (
              <BotaoConfirmar
                acao={sairDaFamilia}
                pergunta={`Sair de ${familia.nome}?`}
                detalhe="Você para de ver os check-ins e sai dos desafios desta família."
                textoConfirmar="Sair"
                className="flex min-h-16 w-full items-center text-left font-semibold text-perigo hover:underline"
              >
                Sair da família
              </BotaoConfirmar>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
