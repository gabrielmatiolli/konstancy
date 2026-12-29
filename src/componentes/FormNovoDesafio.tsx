"use client";

import { useState } from "react";
import { criarDesafio } from "@/acoes/desafios";
import { rotuloCurto, somarDias } from "@/lib/datas";
import { Campo, CampoTexto } from "@/componentes/Campo";
import { Formulario } from "@/componentes/Formulario";
import { Interruptor } from "@/componentes/Interruptor";

const DURACOES = [7, 14, 30];

/**
 * Criar desafio sem precisar mexer em calendário: escolhe a duração em um
 * toque (começa hoje). "Outra" abre os campos de data para quem quer.
 */
export function FormNovoDesafio({ hoje }: { hoje: string }) {
  const [duracao, setDuracao] = useState<number | "outra">(7);
  const fimSugerido = duracao === "outra" ? null : somarDias(hoje, duracao - 1);

  return (
    <Formulario acao={criarDesafio} textoBotao="Criar desafio" textoEnviando="Criando…" className="space-y-9">
      <div className="grupo-de-campos">
        <Campo rotulo="Nome do desafio" name="titulo" required maxLength={100} placeholder="Ex.: Semana sem desculpas" />
        <Campo rotulo="Prêmio para quem vencer" name="premio" required maxLength={200} placeholder="Ex.: Quem perder paga a pizza" />
      </div>

      <fieldset>
        <legend className="rotulo">Quanto tempo dura?</legend>
        <div className="grid grid-cols-4 gap-2">
          {DURACOES.map((d) => (
            <label key={d} className="chip justify-center px-2">
              <input type="radio" name="_duracao" className="sr-only" checked={duracao === d} onChange={() => setDuracao(d)} />
              {d} dias
            </label>
          ))}
          <label className="chip justify-center px-2">
            <input type="radio" name="_duracao" className="sr-only" checked={duracao === "outra"} onChange={() => setDuracao("outra")} />
            Outra
          </label>
        </div>
        {fimSugerido ? (
          <>
            <input type="hidden" name="dataInicio" value={hoje} />
            <input type="hidden" name="dataFim" value={fimSugerido} />
            <p className="mt-3 text-suave" aria-live="polite">
              De hoje até <strong className="font-semibold text-texto">{rotuloCurto(fimSugerido)}</strong>.
            </p>
          </>
        ) : (
          <div className="grupo-de-campos surgir mt-4">
            <div className="grid grid-cols-2 divide-x divide-borda-forte">
              <Campo rotulo="Começa" name="dataInicio" type="date" required defaultValue={hoje} />
              <Campo rotulo="Termina" name="dataFim" type="date" required min={hoje} defaultValue={somarDias(hoje, 29)} />
            </div>
          </div>
        )}
      </fieldset>

      <fieldset>
        <legend className="rotulo">
          Regras extras <span className="text-base font-normal text-suave">(opcional)</span>
        </legend>
        <CampoTexto rotulo="O que mais vale" name="descricao" rows={2} maxLength={1000} placeholder="Ex.: caminhada com o cachorro conta" />
      </fieldset>

      <div className="border-y border-borda py-5">
        <Interruptor
          name="todos"
          defaultChecked
          titulo="Toda a família participa"
          descricao="Desligado, cada um entra pelo botão Participar."
        />
      </div>

      <p className="text-suave">Vence quem treinar em mais dias. Dois check-ins no mesmo dia contam como um.</p>
    </Formulario>
  );
}
