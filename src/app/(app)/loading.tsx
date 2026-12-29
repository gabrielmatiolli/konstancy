/**
 * Esqueleto mostrado na hora do toque, enquanto o servidor responde. Em 4G
 * fraco a próxima tela pode levar segundos; sem isto, o app parece travado.
 */
export default function Carregando() {
  return (
    <div aria-busy="true" aria-label="Carregando">
      <div className="esqueleto h-8 w-44 rounded-full" />
      <div className="esqueleto mt-3 h-4 w-28 rounded-full" />
      <div className="mt-8 grid gap-x-6 gap-y-8 md:grid-cols-3">
        {["", "hidden md:block", "hidden md:block"].map((classe, i) => (
          <div key={i} className={classe}>
            <div className="esqueleto aspect-4/5 rounded-3xl" />
            <div className="esqueleto mt-4 h-4 w-40 rounded-full" />
            <div className="esqueleto mt-2.5 h-4 w-24 rounded-full" />
          </div>
        ))}
      </div>
    </div>
  );
}
