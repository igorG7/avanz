export type Pillar = {
  title: string;
  body: string;
  icon:
    | "compass"
    | "wallet"
    | "map"
    | "headset"
    | "eye"
    | "shield"
    | "file-check"
    | "trending-up";
};

export type Depoimento = {
  quote: string;
  nome: string;
  contexto: string;
  /** Nota da avaliação pública no Google (1 a 5), mostrada em estrelas no card. */
  estrelas?: 1 | 2 | 3 | 4 | 5;
};
