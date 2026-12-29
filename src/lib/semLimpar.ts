import { startTransition, type FormEvent } from "react";

/**
 * `onSubmit` de form ligado a Server Action. O React esvazia o form depois de
 * toda action, até das que devolvem erro; enviando por aqui, quem errou a senha
 * não digita o e-mail de novo. Sem JavaScript, o `action` do form continua valendo.
 */
export const semLimpar = (enviar: (dados: FormData) => void) => (evento: FormEvent<HTMLFormElement>) => {
  evento.preventDefault();
  const dados = new FormData(evento.currentTarget);
  startTransition(() => enviar(dados));
};
