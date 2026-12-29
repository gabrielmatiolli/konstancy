"use client";

import { useActionState, useEffect, useRef, useState, startTransition } from "react";
import { Camera, ImagePlus, Loader2, RefreshCw } from "lucide-react";
import { criarCheckin } from "@/acoes/checkins";
import { estadoInicial } from "@/acoes/estado";
import { ATIVIDADES, duracaoCurta } from "@/lib/atividades";
import { comprimirFoto, LIMITE_ENVIO, MENSAGEM_FOTO_GRANDE } from "@/lib/comprimirFoto";
import { CampoTexto } from "@/componentes/Campo";
import { IconeAtividade } from "@/componentes/IconeAtividade";

const DURACOES = [15, 30, 45, 60, 90];

/** Os quatro cantos do visor da câmera. */
const CANTOS = [
  "top-5 left-5 rounded-tl-2xl border-t-2 border-l-2",
  "top-5 right-5 rounded-tr-2xl border-t-2 border-r-2",
  "bottom-5 left-5 rounded-bl-2xl border-b-2 border-l-2",
  "right-5 bottom-5 rounded-br-2xl border-r-2 border-b-2",
];

const Opcional = () => <span className="text-base font-normal text-suave">(opcional)</span>;

export function CapturaCheckin() {
  const [estado, enviar, pendente] = useActionState(criarCheckin, estadoInicial);
  const [foto, setFoto] = useState<Blob | null>(null);
  const [previa, setPrevia] = useState<string | null>(null);
  const [preparando, setPreparando] = useState(false);
  const [erroFoto, setErroFoto] = useState<string | null>(null);
  const camera = useRef<HTMLInputElement>(null);
  const galeria = useRef<HTMLInputElement>(null);

  useEffect(() => () => void (previa && URL.revokeObjectURL(previa)), [previa]);

  // Comprime assim que a foto chega: a prévia já é a versão leve (menos
  // memória no Android) e o "Publicar" não espera nada além da rede.
  async function escolher(arquivo: File | undefined) {
    if (!arquivo) return;
    setPreparando(true);
    setErroFoto(null);
    const leve = await comprimirFoto(arquivo);
    if (leve.size > LIMITE_ENVIO) {
      // Compressão falhou (formato que o navegador não abre) e o original é grande demais.
      setErroFoto(MENSAGEM_FOTO_GRANDE);
      setPreparando(false);
      return;
    }
    setFoto(leve);
    setPrevia(URL.createObjectURL(leve));
    setPreparando(false);
  }

  function aoEnviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (!foto) return camera.current?.click();
    const dados = new FormData(evento.currentTarget);
    dados.set("foto", foto, "checkin.jpg");
    startTransition(() => enviar(dados));
  }

  const ocupado = pendente || preparando;
  const erro = erroFoto ?? estado.erro;

  return (
    <form onSubmit={aoEnviar} className="md:grid md:grid-cols-2 md:items-start md:gap-12 lg:gap-16">
      {/* Câmera direto (capture) e galeria (sem capture): no Android são duas portas diferentes. */}
      <input ref={camera} type="file" accept="image/*" capture="environment" className="sr-only" tabIndex={-1}
        aria-label="Tirar foto" onChange={(e) => escolher(e.target.files?.[0])} />
      <input ref={galeria} type="file" accept="image/*" className="sr-only" tabIndex={-1}
        aria-label="Escolher da galeria" onChange={(e) => escolher(e.target.files?.[0])} />

      <div className="relative h-[min(56svh,28rem)] min-h-76 overflow-hidden rounded-folha bg-superficie-2 md:sticky md:top-10 md:h-[min(66svh,36rem)]">
        {previa ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element -- prévia local (blob:) */}
            <img src={previa} alt="Prévia do check-in" className="surgir size-full object-cover" />
            <div className="absolute inset-x-4 bottom-4 flex justify-end gap-2">
              <button type="button" onClick={() => galeria.current?.click()} disabled={ocupado} aria-label="Escolher outra da galeria" className="btn-flutuante">
                <ImagePlus className="size-5" aria-hidden />
              </button>
              <button type="button" onClick={() => camera.current?.click()} disabled={ocupado}
                className="btn min-h-11 bg-superficie px-5 text-[15px] text-texto shadow-1">
                {preparando ? <Loader2 className="size-5 animate-spin" aria-hidden /> : <RefreshCw className="size-[18px]" aria-hidden />} Trocar
              </button>
            </div>
          </>
        ) : (
          <>
            {CANTOS.map((canto) => (
              <span key={canto} className={`absolute size-9 border-borda-forte/60 ${canto}`} aria-hidden />
            ))}
            <div className="absolute inset-x-10 top-[24%] text-center" aria-live="polite">
              {preparando ? (
                <p className="subtitulo flex items-center justify-center gap-3">
                  <Loader2 className="size-6 animate-spin" aria-hidden /> Preparando a foto…
                </p>
              ) : (
                <>
                  <p className="subtitulo">Mostre o seu treino</p>
                  <p className="mt-1.5 text-pretty text-suave">Vale selfie, paisagem ou tênis sujo.</p>
                </>
              )}
            </div>
            {/* Como na câmera do celular: galeria à esquerda, disparador no meio. */}
            <div className="absolute inset-x-6 bottom-9 grid grid-cols-3 items-center">
              <button type="button" onClick={() => galeria.current?.click()} disabled={preparando}
                className="group grid min-h-20 place-items-center content-center gap-1.5 text-sm font-semibold disabled:opacity-50">
                <span className="grid size-12 place-items-center rounded-2xl bg-superficie shadow-1 transition-transform duration-200 ease-suave group-active:scale-90">
                  <ImagePlus className="size-5" aria-hidden />
                </span>
                Galeria
              </button>
              <button type="button" onClick={() => camera.current?.click()} disabled={preparando} aria-label="Tirar foto do treino"
                className="group mx-auto grid size-[88px] place-items-center rounded-full border-4 border-marca p-1.5 disabled:opacity-50">
                <span className="btn-primario size-full min-h-0 p-0 group-hover:bg-[100%_0] group-active:scale-90">
                  <Camera className="size-7" aria-hidden />
                </span>
              </button>
            </div>
          </>
        )}
      </div>

      <div className="mt-8 space-y-9 md:mt-0">
        <fieldset>
          <legend className="rotulo">O que você fez?</legend>
          <div className="flex flex-wrap gap-2">
            {ATIVIDADES.map((a) => (
              <label key={a} className="chip pl-3.5">
                <input type="radio" name="atividade" value={a} className="sr-only" />
                <IconeAtividade atividade={a} />
                {a}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="rotulo">
            Quanto tempo? <Opcional />
          </legend>
          <div className="flex flex-wrap gap-2">
            {DURACOES.map((d) => (
              <label key={d} className="chip tabular-nums">
                <input type="radio" name="duracaoMin" value={d} className="sr-only" />
                {duracaoCurta(d)}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="rotulo">
            Quer contar algo? <Opcional />
          </legend>
          <CampoTexto rotulo="Como foi o treino" name="descricao" rows={3} maxLength={500} />
        </fieldset>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-borda bg-fundo">
        <div className="mx-auto max-w-[75rem] px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:px-10 md:py-4">
          {/* Junto do botão: quem publica com a tela no alto também vê o que deu errado. */}
          {erro && !ocupado && (
            <p className="erro mb-3" role="alert">
              {erro}
            </p>
          )}
          <button type="submit" className="btn-primario flex min-h-14 w-full md:ml-auto md:w-auto md:px-10" disabled={ocupado}>
            {pendente ? (
              <>
                <Loader2 className="size-5 animate-spin" aria-hidden /> Publicando…
              </>
            ) : foto ? (
              "Publicar check-in"
            ) : (
              <>
                <Camera className="size-5" aria-hidden /> Tirar foto
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
