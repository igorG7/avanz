import type { FAQItem } from "@/components/shared/FAQ";
import { empreendimentos, type Empreendimento } from "./empreendimentos";

/**
 * Conteúdo da página de cidade. Ela só faz sentido com conteúdo próprio da
 * cidade: sem isso, vira cópia da página do empreendimento com outro nome.
 * Campo vazio esconde a seção; cada número precisa de fonte.
 */
export type Cidade = {
  /** Vai na URL como /lotes-em-<slug>. */
  slug: string;
  nome: string;
  /** Enquanto false, a página fica fora do sitemap, com noindex e sem link na home. */
  publicado: boolean;
  resumo?: string;
  /** Foto de fundo do hero; o texto fica sobre uma camada escura. */
  capa?: string;
  /** Só o tempo de carro, sem quilometragem (decisão do Igor, 23/11/2026). */
  tempoAteBH?: string;
  descricaoMeta?: string;
  /** Texto buscado no Google Maps para o mapa embutido. */
  mapa?: string;
  sobre?: { titulo: string; texto: string }[];
  faq?: FAQItem[];
};

export const cidades: Cidade[] = [
  {
    slug: "mateus-leme",
    nome: "Mateus Leme",
    // Publicada pelo Igor em 30/11/2026, junto com Estrela do Sul e Santa Clara.
    publicado: true,
    // Acessos e natureza confirmados pelo Igor em 25/11/2026.
    // Tempo até o centro de BH pelo Google Maps, a partir do Santa Clara, perto
    // do centro da cidade (print do Igor, 27/11/2026: 1h13, 58,8 km).
    resumo:
      "Cidade da Região Metropolitana de Belo Horizonte, com clima de interior, a cerca de 1h15 de carro da capital.",
    tempoAteBH: "Cerca de 1h15 de carro",
    capa: "/images/cidades/mateus-leme/vista-montanhas.webp",
    mapa: "Mateus Leme MG",
    sobre: [
      {
        titulo: "Acessos",
        texto: "MG-050 duplicada, com vias marginais e ligação com a BR-381, a BR-262 e o Anel Rodoviário de Belo Horizonte.",
      },
      {
        // Lagoas ficaram de fora: existem, mas não são pontos de lazer (Igor, 25/11/2026).
        // A Serra pode ser citada como atrativo da cidade; o cuidado registrado na
        // memória é não amarrar a marca de um empreendimento à imagem dela.
        titulo: "Natureza",
        texto: "A Serra do Elefante, Monumento Natural do município, tem mirante, trilhas e cachoeira. Aos pés da serra fica o Parque Ecológico Reserva da Serra.",
      },
      // Serviços informados pelo Igor em 25/11/2026; sem nome de marca de
      // propósito, porque envelhece rápido e sugere relação com a Avanz.
      {
        titulo: "Saúde e educação",
        texto: "UPA de Mateus Leme, Hospital Santa Terezinha, centros de saúde e clínicas. Escolas municipais, estaduais e particulares.",
      },
      {
        titulo: "Comércio",
        texto: "Supermercados locais e de rede, farmácias, lojas, agências bancárias e serviços do dia a dia, concentrados no centro da cidade.",
      },
      {
        titulo: "Quem compra aqui",
        texto: "Famílias que querem morar com mais tranquilidade sem perder o acesso à capital, e quem compra para investir, seja para revender no futuro ou para construir e alugar.",
      },
      {
        // IBGE, tabelas 1378 e 4709 (Censos 2010 e 2022), consultadas em 25/11/2026.
        // PIB fica de fora: valor nominal, sem descontar a inflação.
        titulo: "Crescimento",
        texto: "Entre os Censos de 2010 e 2022, a população de Mateus Leme passou de 27.856 para 37.841 habitantes, um crescimento de 36%. No mesmo período, Minas Gerais cresceu 5%. Fonte: IBGE.",
      },
    ],
    // As perguntas dos loteamentos à venda e da escritura e registro são
    // montadas pela página a partir dos empreendimentos da cidade; não repetir aqui.
    faq: [
      {
        q: "Quanto tempo leva de Mateus Leme até Belo Horizonte?",
        a: "Cerca de 1h15 de carro até o centro de BH, pela BR-262 ou pela BR-381.",
      },
      {
        q: "Preciso de aprovação do banco para comprar lote em Mateus Leme?",
        a: "Nos loteamentos atendidos pela Avanz em Mateus Leme, o pagamento é feito direto com a loteadora, sem análise de banco. A aprovação bancária só é necessária em compras pelo Minha Casa, Minha Vida.",
      },
      {
        q: "A cidade tem hospital e escolas?",
        a: "Sim. Mateus Leme tem a UPA, o Hospital Santa Terezinha, centros de saúde e clínicas, além de escolas municipais, estaduais e particulares.",
      },
      {
        q: "Para quem é indicado comprar lote em Mateus Leme?",
        a: "Para famílias que querem morar com mais tranquilidade sem perder o acesso à capital, e para quem compra para investir, seja para revender no futuro ou para construir e alugar.",
      },
      {
        q: "Mateus Leme está crescendo?",
        a: "Sim. Pelos Censos do IBGE, a população passou de 27.856 habitantes em 2010 para 37.841 em 2022, um crescimento de 36%. No mesmo período, Minas Gerais cresceu 5%.",
      },
    ],
  },
  {
    slug: "caetanopolis",
    nome: "Caetanópolis",
    publicado: false,
    resumo:
      "Cidade mineira com comércio de bairro, acesso pela BR-040 e a cerca de 8 minutos de carro de Paraopeba.",
    // Referência sem trânsito. O Maps deu 2h02 em 01/12/2026, com chuva e trânsito;
    // o levantamento do Igor e o trecho até Ribeirão das Neves apontam cerca de 1h30.
    tempoAteBH: "Cerca de 1h30 de carro",
    descricaoMeta:
      "Conheça Caetanópolis, em Minas Gerais. Veja como é a infraestrutura da cidade, o comércio local e os acessos a Paraopeba e Sete Lagoas pela BR-040.",
    mapa: "Caetanópolis MG",
    sobre: [
      {
        // Rotas do Google Maps enviadas pelo Igor em 01/12/2026, de centro a centro:
        // Paraopeba 3,1 km/8 min; Sete Lagoas 33,5 km/37 min; Ribeirão das Neves
        // 72 km/1h10; Belo Horizonte 99,6 km (2h02 com chuva e trânsito).
        titulo: "Acessos pela BR-040",
        texto: "Paraopeba fica a cerca de 3 km, 8 minutos de carro. Pela BR-040, são cerca de 34 km até Sete Lagoas, 72 km até Ribeirão das Neves e 100 km até Belo Horizonte.",
      },
      {
        // Sem citar bairro: a fibra chega também ao Estrela Dalva, longe do centro (Igor, 01/12/2026).
        titulo: "Infraestrutura urbana",
        texto: "Caetanópolis tem ruas pavimentadas, atendimento por transporte intermunicipal, energia da Cemig e internet por fibra óptica.",
      },
      {
        titulo: "Comércio e compras",
        texto: "Supermercados locais, padarias, açougues, farmácias e lojas de materiais de construção atendem às compras do dia a dia. O comércio se concentra no Centro e no bairro Nossa Senhora das Graças.",
      },
      {
        // Unidades locais registradas no CNES e na Secretaria de Estado de Saúde de Minas Gerais.
        titulo: "Saúde",
        texto: "A cidade conta com o Hospital Dr. Pacífico Mascarenhas, o Centro de Saúde Dona Elisa Cardoso, um CAPS e uma clínica municipal de fisioterapia. Sete Lagoas é a referência regional para atendimentos de maior complexidade.",
      },
      {
        titulo: "Paraopeba a poucos minutos",
        texto: "A cidade vizinha complementa o comércio de Caetanópolis com supermercados de maior porte, atacarejo e mais opções de lojas e serviços. Paraopeba também abriga uma Floresta Nacional no Cerrado.",
      },
      {
        // IBGE, Censo 2022 (API de agregados, código 3109907, consultada em 01/12/2026):
        // tabela 4709, população 11.435; tabela 6804, 78,75% dos domicílios na rede geral
        // de água; tabela 6805, 70,25% na rede geral de esgoto ou pluvial. O texto afirma
        // só que as redes existem, como no Estrela Dalva (Igor, 01/12/2026).
        titulo: "População e saneamento",
        texto: "Caetanópolis tinha 11.435 habitantes no Censo de 2022. A cidade conta com redes de abastecimento de água e de esgotamento sanitário.",
      },
    ],
    faq: [
      {
        q: "Quanto tempo leva de Caetanópolis até Belo Horizonte?",
        a: "São cerca de 100 km pela BR-040. Sem trânsito, a viagem leva cerca de 1h30 de carro; com chuva ou trânsito intenso, pode passar de 2 horas.",
      },
      {
        q: "Onde fazer compras em Caetanópolis?",
        a: "Os supermercados, padarias e farmácias locais atendem às compras do dia a dia, principalmente no Centro e em Nossa Senhora das Graças. Para compras maiores, Paraopeba fica a cerca de 8 minutos de carro e tem supermercados de maior porte e atacarejo.",
      },
      {
        q: "Caetanópolis tem hospital?",
        a: "Sim. A cidade conta com o Hospital Dr. Pacífico Mascarenhas. Sete Lagoas, a cerca de 34 km, é a referência regional para atendimentos de maior complexidade.",
      },
    ],
  },
];

export function cidadePath(c: Cidade): string {
  return `/lotes-em-${c.slug}`;
}

export function getCidadePorSegmento(segmento: string): Cidade | undefined {
  return cidades.find((c) => `lotes-em-${c.slug}` === segmento);
}

export function cidadeDoEmpreendimento(emp: Empreendimento): Cidade | undefined {
  return cidades.find((c) => c.slug === emp.cidadeSlug);
}

/**
 * Página publicada só lista empreendimentos publicados, para não levar o
 * visitante a uma página com noindex. Em prévia (não publicada), lista todos.
 */
export function empreendimentosDaCidade(c: Cidade): Empreendimento[] {
  return empreendimentos.filter(
    (e) => e.cidadeSlug === c.slug && (e.publicado || !c.publicado),
  );
}

/** Mesma regra no sentido inverso: página publicada não aponta para prévia. */
export function cidadeVisivelPara(emp: Empreendimento): Cidade | undefined {
  const c = cidadeDoEmpreendimento(emp);
  return c && (c.publicado || !emp.publicado) ? c : undefined;
}
