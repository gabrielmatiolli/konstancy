import Link from "next/link";
import { Simbolo } from "@/componentes/Marca";

/** O que a pessoa procurava não existe (mais): diz o que houve e leva de volta. */
export function NadaAqui({ titulo, texto }: { titulo: string; texto: string }) {
  return (
    <div className="mx-auto flex min-h-[75svh] w-full max-w-md flex-col items-center justify-center text-center">
      <Simbolo altura={56} />
      <h1 className="titulo-pagina mt-6">{titulo}</h1>
      <p className="mt-2 text-pretty text-suave">{texto}</p>
      <Link href="/" className="btn-primario mt-8 w-full max-w-xs">
        Ir para o início
      </Link>
    </div>
  );
}
