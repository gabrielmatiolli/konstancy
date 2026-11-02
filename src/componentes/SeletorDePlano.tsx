import { formatarPreco, PLANOS, type IdDoPlano } from "@/lib/planos";

/** Escolha do plano em cartões. `minimo` trava os planos menores que a família. */
export function SeletorDePlano({ selecionado = "FAMILIA", minimo = 1 }: { selecionado?: IdDoPlano; minimo?: number }) {
  return (
    <fieldset className="space-y-2">
      <legend className="rotulo">Plano</legend>
      {PLANOS.map((plano) => (
        <label
          key={plano.id}
          className="flex min-h-16 cursor-pointer items-center gap-3 rounded-xl border border-borda bg-superficie px-4 py-2 transition-colors has-checked:border-marca has-checked:bg-marca-suave has-disabled:cursor-not-allowed has-disabled:opacity-50 has-focus-visible:outline-2 has-focus-visible:outline-marca"
        >
          <input
            type="radio"
            name="plano"
            value={plano.id}
            defaultChecked={plano.id === selecionado}
            disabled={plano.membros < minimo}
            required
            className="sr-only"
          />
          <span className="min-w-0 flex-1">
            <span className="block font-normal">{plano.nome}</span>
            <span className="block text-sm text-suave">Até {plano.membros} pessoas</span>
          </span>
          <span className="text-right text-[15px] font-normal tabular-nums">
            {formatarPreco(plano.precoCentavos)}
            <span className="block text-xs font-light text-suave">por mês</span>
          </span>
        </label>
      ))}
    </fieldset>
  );
}
