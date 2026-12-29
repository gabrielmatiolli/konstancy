import Link from "next/link";
import { X } from "lucide-react";
import { CapturaCheckin } from "@/componentes/CapturaCheckin";

export const metadata = { title: "Novo check-in" };

export default function PaginaNovoCheckin() {
  return (
    <>
      <header className="mb-5 flex items-center gap-3 md:mb-8">
        <Link href="/" aria-label="Fechar" className="btn-icone bg-superficie-2 hover:bg-superficie-3">
          <X className="size-5" strokeWidth={2.2} aria-hidden />
        </Link>
        <h1 className="titulo-pagina">Check-in de hoje</h1>
      </header>
      <CapturaCheckin />
    </>
  );
}
