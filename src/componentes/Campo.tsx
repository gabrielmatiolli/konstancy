import type { ComponentProps, ReactNode } from "react";

/**
 * Campo com o rótulo dentro: ele começa no lugar do texto e sobe quando a
 * pessoa toca ou já há algo escrito. O `placeholder` (exemplo) só aparece em
 * foco. `children` entra por cima, à direita (mostrar senha).
 */
export function Campo({
  rotulo,
  name,
  id = name,
  placeholder = " ", // nunca vazio: é ele que diz ao CSS se há texto
  children,
  className = "",
  ...resto
}: { rotulo: ReactNode; children?: ReactNode } & ComponentProps<"input">) {
  return (
    <div className="campo">
      <input id={id} name={name} placeholder={placeholder} className={className} {...resto} />
      <label htmlFor={id}>{rotulo}</label>
      {children}
    </div>
  );
}

export function CampoTexto({
  rotulo,
  name,
  id = name,
  placeholder = " ",
  ...resto
}: { rotulo: ReactNode } & ComponentProps<"textarea">) {
  return (
    <div className="campo">
      <textarea id={id} name={name} placeholder={placeholder} className="resize-none" {...resto} />
      <label htmlFor={id}>{rotulo}</label>
    </div>
  );
}
