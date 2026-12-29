import Link from "next/link";
import { Marca } from "@/componentes/Marca";

/** Termos e privacidade: texto corrido, abertos sem login. */
export default function LayoutLegal({ children }: { children: React.ReactNode }) {
  return (
    <main className="mx-auto w-full max-w-2xl px-5 py-8 md:py-12">
      <Link href="/" className="mb-8 inline-flex min-h-11 items-center rounded-lg" aria-label="Konstancy, início">
        <Marca />
      </Link>
      <article className="space-y-4 text-[17px] leading-relaxed [&_a]:font-semibold [&_a]:underline [&_a]:underline-offset-4 [&_h1]:text-[32px] [&_h1]:leading-tight [&_h1]:font-bold [&_h1]:tracking-[-0.025em] [&_h2]:pt-6 [&_h2]:text-[22px] [&_h2]:leading-7 [&_h2]:font-semibold [&_h2]:tracking-[-0.015em]">
        {children}
      </article>
    </main>
  );
}
