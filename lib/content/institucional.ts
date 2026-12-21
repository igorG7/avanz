import type { ProcessStep } from "@/components/home/ProcessSteps";
import type { Depoimento } from "./types";

export const processo: ProcessStep[] = [
  {
    icon: "headset",
    title: "Entender para atender",
    body: "Você conta objetivo, região e necessidade. A Avanz organiza o cenário.",
  },
  {
    icon: "compass",
    title: "Análise e proposta",
    body: "Selecionamos opções e alinhamos expectativas: terreno, loteamento, MCMV ou médio/alto padrão.",
  },
  {
    icon: "route",
    title: "Visita e decisão",
    body: "Agendamos e acompanhamos. Sem surpresa no meio do caminho.",
  },
  {
    icon: "file-check",
    title: "Condições e fechamento",
    body: "Apresentamos as condições disponíveis e orientamos o fechamento com clareza.",
  },
];

/** Perfil da Avanz no Google (Maps), com as avaliações públicas. */
export const AVALIACOES_GOOGLE_URL = "https://share.google/q8o9wgZCknfYF9D9N";

/**
 * Só depoimentos confirmados como reais pela Avanz. Decisão do Igor
 * (21/12/2026): sempre assinados como "Cliente Avanz", e o texto do cliente
 * nunca é corrigido; avaliação mal escrita entra só por um trecho já bem
 * escrito, com "…" no corte, ou fica de fora.
 */
export const depoimentos: Depoimento[] = [
  {
    quote: "…Informa todas as cláusulas de contratos e presta um ótimo pós venda.",
    nome: "Cliente Avanz",
    contexto: "Avaliação no Google",
    google: true,
  },
  {
    quote: "…que atendimento excelente e cheio de empatia! Eles sonham junto com a gente",
    nome: "Cliente Avanz",
    contexto: "Avaliação no Google",
    google: true,
  },
  {
    quote: "Ótimo profissional, resolve tudo com muita clareza e agilidade, está de parabéns.",
    nome: "Cliente Avanz",
    contexto: "Avaliação no Google",
    google: true,
  },
  {
    // Enviado pelo WhatsApp, não está no Google.
    quote:
      "Tenho que agradecer muito a vocês, pois realmente enxergaram o que eu precisava e me conduziram até um lote que me conquistou e que atendia exatamente aos meus objetivos. Fui muito bem tratada e para mim isso conta muito, só agradecimentos!",
    nome: "Cliente Avanz",
    contexto: "compradora de lote",
  },
];
