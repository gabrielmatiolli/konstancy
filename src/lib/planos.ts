/**
 * Catálogo dos planos: fonte única para a landing, as telas e o script que cria
 * os preços na Stripe (`npm run stripe:configurar`). Sem imports de servidor —
 * também roda em componentes e no script.
 */
export type IdDoPlano = "DUPLA" | "FAMILIA" | "GRANDE";

export interface Plano {
  id: IdDoPlano;
  nome: string;
  /** Preço mensal em centavos de real. Mudar aqui exige criar um preço novo na Stripe. */
  precoCentavos: number;
  /** Máximo de pessoas na família, contando quem assina. */
  membros: number;
  /** Desafios acontecendo ao mesmo tempo; null = sem limite. */
  desafios: number | null;
  chamada: string;
  destaque?: boolean;
}

export const PLANOS: Plano[] = [
  { id: "DUPLA", nome: "Dupla", precoCentavos: 1690, membros: 2, desafios: 1, chamada: "Para o casal ou a dupla de treino." },
  {
    id: "FAMILIA",
    nome: "Família",
    precoCentavos: 2490,
    membros: 6,
    desafios: 3,
    chamada: "Para a casa toda, e os avós também.",
    destaque: true,
  },
  { id: "GRANDE", nome: "Família Grande", precoCentavos: 3990, membros: 12, desafios: null, chamada: "Para tios, primos e o grupo inteiro." },
];

export const DIAS_DE_TESTE = 7;

/** Identifica o preço na Stripe; o `lookup_key` sobrevive à troca do valor. */
export function chaveDoPreco(id: IdDoPlano) {
  return `konstancy_${id.toLowerCase()}_mensal`;
}

export function planoPorId(id: unknown): Plano | null {
  return PLANOS.find((p) => p.id === id) ?? null;
}

export function formatarPreco(centavos: number) {
  return (centavos / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

/** Preço do plano dividido por todas as vagas — o argumento de venda. */
export function precoPorPessoa(plano: Plano) {
  return formatarPreco(Math.ceil(plano.precoCentavos / plano.membros));
}

/** `past_due` segue liberado: a Stripe ainda está tentando cobrar de novo. */
const STATUS_COM_ACESSO = new Set(["trialing", "active", "past_due"]);

export function usoLiberado(status: string) {
  return STATUS_COM_ACESSO.has(status);
}
