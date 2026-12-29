import { NadaAqui } from "@/componentes/NadaAqui";

/** O link muda quando a família gera um código novo: o antigo cai aqui. */
export default function ConviteNaoEncontrado() {
  return (
    <main className="px-5">
      <NadaAqui titulo="Este convite não vale mais" texto="Peça um link novo para quem te chamou." />
    </main>
  );
}
