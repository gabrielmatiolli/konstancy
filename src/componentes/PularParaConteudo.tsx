/** Aparece no primeiro Tab da página e leva direto ao `id="conteudo"`, sem passar pelo menu. */
export function PularParaConteudo() {
  return (
    <a href="#conteudo" className="btn-suave fixed top-3 left-3 z-50 -translate-y-20 shadow-2 focus-visible:translate-y-0">
      Pular para o conteúdo
    </a>
  );
}
