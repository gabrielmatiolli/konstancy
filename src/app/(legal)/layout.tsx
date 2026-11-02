import Link from "next/link";
import { Marca } from "@/componentes/Marca";

/** Termos e privacidade: texto corrido, abertos sem login. */
export default function LayoutLegal({ children }: { children: React.ReactNode }) {
  return (
    <main className="mx-auto w-full max-w-2xl px-5 py-10">
      <Link href="/" className="mb-8 inline-flex items-center gap-2.5">
        <Marca tamanho={24} fundo={false} />
        <span className="text-xl font-light">konstancy</span>
      </Link>
      <article className="space-y-4 text-[16px] leading-relaxed [&_h1]:text-[32px] [&_h1]:leading-tight [&_h1]:font-light [&_h2]:pt-4 [&_h2]:text-xl [&_h2]:font-normal">
        {children}
      </article>
    </main>
  );
}
