import Link from "next/link";
import { ArrowLeft } from "lucide-react";

/** Cabeçalho das telas: voltar opcional, título grande e ação à direita. */
export function Topo({
  titulo,
  subtitulo,
  voltar,
  acao,
}: {
  titulo: React.ReactNode;
  subtitulo?: React.ReactNode;
  /** Caminho do botão voltar. */
  voltar?: string;
  acao?: React.ReactNode;
}) {
  return (
    <header className="mb-6 md:mb-8">
      {voltar && (
        <Link href={voltar} aria-label="Voltar" className="btn-icone mb-4 bg-superficie-2 hover:bg-superficie-3">
          <ArrowLeft className="size-5" strokeWidth={2.2} aria-hidden />
        </Link>
      )}
      <div className="flex min-h-11 items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="titulo-pagina">{titulo}</h1>
          {subtitulo && <p className="mt-1 wrap-anywhere text-suave">{subtitulo}</p>}
        </div>
        {acao}
      </div>
    </header>
  );
}
