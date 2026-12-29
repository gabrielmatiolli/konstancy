"use client";

/**
 * Campo do código de 6 dígitos: teclado numérico, sugestão automática do
 * código (autocomplete="one-time-code" — o iPhone e o teclado do Google
 * oferecem o número do e-mail/SMS) e envio sozinho ao completar. É um campo só
 * (colar e a sugestão funcionam) sobre seis caixas desenhadas atrás.
 */
export function CampoCodigo({ autoFocus = true }: { autoFocus?: boolean }) {
  return (
    <div className="group relative mx-auto h-15 w-[19rem]">
      <div className="absolute inset-0 grid grid-cols-6 gap-2" aria-hidden>
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} className="rounded-campo border border-borda-forte bg-superficie transition-colors group-focus-within:border-texto" />
        ))}
      </div>
      <input
        name="codigo"
        aria-label="Código de 6 números"
        inputMode="numeric"
        autoComplete="one-time-code"
        pattern="[0-9]{6}"
        maxLength={6}
        required
        autoFocus={autoFocus}
        onChange={(e) => {
          const campo = e.currentTarget;
          campo.value = campo.value.replace(/\D/g, "").slice(0, 6);
          if (campo.value.length === 6) campo.form?.requestSubmit();
        }}
        // Cada caixa tem 44px e 8px de respiro: o espaço entre letras completa os 52px de passo.
        // 0.63em é a largura do algarismo tabular da Figtree (1ch mediria o zero comum, mais largo).
        className="absolute inset-y-0 left-0 w-[calc(100%+0.5rem)] bg-transparent pl-[calc((44px-0.63em)/2)] text-[28px] font-semibold tracking-[calc(52px-0.63em)] tabular-nums outline-none"
      />
    </div>
  );
}
