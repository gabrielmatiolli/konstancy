import { NadaAqui } from "@/componentes/NadaAqui";

export const metadata = { title: "Página não encontrada" };

export default function NaoEncontrada() {
  return (
    <main className="px-5">
      <NadaAqui titulo="Esta página não existe" texto="Confira o endereço ou volte para o início." />
    </main>
  );
}
