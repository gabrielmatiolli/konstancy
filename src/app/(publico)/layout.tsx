import Image from "next/image";
import foto from "@/app/site/fotos/final.webp";
import { Marca } from "@/componentes/Marca";

/**
 * Login, cadastro e códigos. No celular, a foto fica em cima e o formulário
 * numa folha que sobe sobre ela; no computador, lado a lado.
 */
export default function LayoutPublico({ children }: { children: React.ReactNode }) {
  return (
    <div className="lg:grid lg:grid-cols-2">
      <aside className="relative h-[30svh] min-h-48 lg:sticky lg:top-0 lg:order-last lg:h-svh lg:p-4">
        <div className="relative size-full overflow-hidden bg-floresta lg:rounded-folha">
          <Image
            src={foto}
            alt=""
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 64rem) 100vw, 50vw"
            className="object-cover object-[50%_35%]"
          />
          <div className="absolute inset-0 hidden bg-linear-to-t from-black/65 to-transparent to-50% lg:block" />
          <p className="absolute bottom-10 left-10 hidden max-w-md text-[40px] leading-[1.08] font-bold tracking-[-0.03em] text-balance text-white lg:block">
            A família treinando junto, um dia de cada vez.
          </p>
        </div>
      </aside>
      <main className="relative -mt-8 rounded-t-folha bg-fundo px-5 pt-7 pb-10 lg:mt-0 lg:flex lg:min-h-svh lg:flex-col lg:rounded-none lg:px-16 lg:py-10">
        <Marca />
        <div className="mx-auto mt-8 w-full max-w-md lg:my-auto lg:py-10">{children}</div>
      </main>
    </div>
  );
}
