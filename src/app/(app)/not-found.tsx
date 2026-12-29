import { NadaAqui } from "@/componentes/NadaAqui";

/** Check-in ou desafio apagado, quase sempre aberto por uma notificação antiga. A navegação continua em volta. */
export default function NaoEncontrado() {
  return <NadaAqui titulo="Não encontramos esta página" texto="Ela pode ter sido apagada ou ser de outra família." />;
}
