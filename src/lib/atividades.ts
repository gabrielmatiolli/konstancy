/** Lista curta oferecida no check-in. O desenho de cada uma está em IconeAtividade.tsx. */
export const ATIVIDADES = [
  "Caminhada",
  "Corrida",
  "Academia",
  "Bike",
  "Funcional",
  "Natação",
  "Yoga",
  "Futebol",
  "Dança",
  "Outra",
] as const;

interface Treino {
  atividade: string | null;
  duracaoMin: number | null;
}

/** "45 min", "1 h", "1h30" */
export function duracaoCurta(min: number) {
  if (min < 60) return `${min} min`;
  const resto = min % 60;
  return resto ? `${Math.floor(min / 60)}h${String(resto).padStart(2, "0")}` : `${min / 60} h`;
}

/** O que a pessoa informou: ["Corrida", "35 min"], só um dos dois ou nada. */
export function partesDoTreino({ atividade, duracaoMin }: Treino) {
  return [atividade, duracaoMin && duracaoCurta(duracaoMin)].filter((parte) => typeof parte === "string");
}

/** "Corrida · 35 min": etiqueta sobre a foto. Null quando a pessoa não informou nada. */
export function resumoDoTreino(treino: Treino) {
  return partesDoTreino(treino).join(" · ") || null;
}

/** "35 minutos de corrida": título da tela do check-in. Null quando a pessoa não informou nada. */
export function tituloDoTreino({ atividade, duracaoMin }: Treino) {
  const nome = atividade === "Outra" ? null : atividade;
  if (!duracaoMin) return nome;
  const h = Math.floor(duracaoMin / 60);
  const m = duracaoMin % 60;
  const horas = h && `${h} hora${h > 1 ? "s" : ""}`;
  const minutos = m && (h && m === 30 ? "meia" : `${m} minuto${m > 1 ? "s" : ""}`);
  return `${[horas, minutos].filter(Boolean).join(" e ")} de ${nome?.toLowerCase() ?? "treino"}`;
}
