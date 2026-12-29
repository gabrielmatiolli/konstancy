import { formatarPreco, PLANOS, type IdDoPlano } from "@/lib/planos";

/** Escolha do plano em cartões. `minimo` trava os planos menores que a família. */
export function SeletorDePlano({ selecionado = "FAMILIA", minimo = 1 }: { selecionado?: IdDoPlano; minimo?: number }) {
  return (
    <fieldset className="space-y-3">
      <legend className="rotulo">Escolha o plano</legend>
      {PLANOS.map((plano) => (
        <label
          key={plano.id}
          className="flex min-h-18 cursor-pointer items-center gap-3 rounded-2xl border border-borda-forte/45 bg-superficie px-4 py-3 transition-[border-color,background-color,box-shadow] duration-150 hover:border-texto has-checked:border-texto has-checked:bg-superficie-2 has-checked:shadow-[inset_0_0_0_1px_var(--texto)] has-disabled:cursor-not-allowed has-disabled:opacity-50 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-texto"
        >
          <input
            type="radio"
            name="plano"
            value={plano.id}
            defaultChecked={plano.id === selecionado}
            disabled={plano.membros < minimo}
            required
            className="peer sr-only"
          />
          <span
            className="size-[22px] shrink-0 rounded-full border-2 border-borda-forte bg-superficie transition-[border-width,border-color] duration-150 peer-checked:border-[7px] peer-checked:border-texto"
            aria-hidden
          />
          <span className="min-w-0 flex-1">
            <span className="block font-semibold">{plano.nome}</span>
            <span className="block text-sm text-suave">Até {plano.membros} pessoas</span>
          </span>
          <span className="text-right font-semibold tabular-nums">
            {formatarPreco(plano.precoCentavos)}
            <span className="block text-sm font-normal text-suave">por mês</span>
          </span>
        </label>
      ))}
    </fieldset>
  );
}
