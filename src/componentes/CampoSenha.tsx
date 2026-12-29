"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Campo } from "@/componentes/Campo";

/** Senha com "mostrar": no celular é mais fácil conferir do que digitar duas vezes. */
export function CampoSenha({
  rotulo = "Senha",
  name = "senha",
  nova = false,
  autoFocus,
}: {
  rotulo?: string;
  name?: string;
  /** Senha sendo criada: o gerenciador de senhas oferece uma forte. */
  nova?: boolean;
  autoFocus?: boolean;
}) {
  const [visivel, setVisivel] = useState(false);
  return (
    <Campo
      rotulo={rotulo}
      name={name}
      type={visivel ? "text" : "password"}
      autoComplete={nova ? "new-password" : "current-password"}
      minLength={nova ? 6 : undefined}
      maxLength={nova ? 100 : undefined}
      required
      autoFocus={autoFocus}
      className="pr-14"
    >
      <button
        type="button"
        onClick={() => setVisivel((v) => !v)}
        aria-label={visivel ? "Esconder senha" : "Mostrar senha"}
        className="btn-icone absolute top-1/2 right-1.5 -translate-y-1/2 text-suave"
      >
        {visivel ? <EyeOff className="size-5" aria-hidden /> : <Eye className="size-5" aria-hidden />}
      </button>
    </Campo>
  );
}
