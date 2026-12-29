import { Check } from "lucide-react";

/** Interruptor liga/desliga com a mesma cara em todo sistema (é um checkbox por baixo). */
export function Interruptor({
  name,
  defaultChecked,
  titulo,
  descricao,
}: {
  name: string;
  defaultChecked?: boolean;
  titulo: string;
  descricao?: string;
}) {
  return (
    <label className="flex min-h-12 cursor-pointer items-center gap-4">
      <span className="min-w-0 flex-1">
        <span className="block font-semibold">{titulo}</span>
        {descricao && <span className="mt-0.5 block text-[15px] text-suave">{descricao}</span>}
      </span>
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="peer sr-only" />
      {/* O visto dentro do botão diz "ligado" também para quem não distingue as cores. */}
      <span
        aria-hidden
        className="relative h-8 w-13 shrink-0 rounded-full bg-borda-forte transition-colors duration-200 peer-checked:bg-marca peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-texto *:transition-[transform,opacity] *:duration-200 *:ease-suave peer-checked:*:translate-x-5 peer-checked:*:*:opacity-100"
      >
        <span className="absolute top-1 left-1 grid size-6 place-items-center rounded-full bg-white">
          <Check className="size-3.5 text-tinta opacity-0" strokeWidth={3} />
        </span>
      </span>
    </label>
  );
}
