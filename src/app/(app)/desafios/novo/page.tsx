import Link from "next/link";
import { Trophy } from "lucide-react";
import { exigirFamilia } from "@/lib/familia";
import { limiteDeDesafios } from "@/lib/desafios";
import { hoje } from "@/lib/datas";
import { FormNovoDesafio } from "@/componentes/FormNovoDesafio";
import { Topo } from "@/componentes/Topo";
import { Vazio } from "@/componentes/Vazio";

export const metadata = { title: "Novo desafio" };

export default async function PaginaNovoDesafio() {
  const { familia, assinatura } = await exigirFamilia();
  // Avisa antes: ninguém preenche o desafio inteiro para descobrir que não cabe mais um.
  const limite = await limiteDeDesafios(familia.id, assinatura?.plano);

  return (
    <div className="coluna">
      <Topo
        voltar="/desafios"
        titulo="Novo desafio"
        subtitulo={limite ? undefined : "Combine um prazo e um prêmio. A família faz o resto."}
      />
      {limite ? (
        <Vazio icone={Trophy} titulo="Já tem desafio de sobra" texto={limite}>
          <Link href="/desafios" className="btn-primario w-full">
            Ver os desafios
          </Link>
          <Link href="/assinatura" className="link mt-2 inline-flex min-h-11 items-center">
            Ver planos
          </Link>
        </Vazio>
      ) : (
        <FormNovoDesafio hoje={hoje()} />
      )}
    </div>
  );
}
