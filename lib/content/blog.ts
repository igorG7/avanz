import type { FAQItem } from "@/components/shared/FAQ";
import { cidadePath, cidades } from "./cidades";
import { empreendimentos } from "./empreendimentos";

/**
 * Artigos do blog, a partir das dúvidas que os vendedores recebem (plano de
 * SEO local, fase 5).
 *
 * Regras:
 * - lei, prazo ou regra de FGTS e cartório só entram com fonte oficial, anotada
 *   em comentário com a data da consulta; sem fonte, o texto fica geral
 *   ("confira com o cartório");
 * - condições da Avanz só como já estão no site: pagamento direto com a
 *   loteadora, contrato particular durante o pagamento, escritura após a
 *   quitação, banco só no Minha Casa, Minha Vida;
 * - enquanto `publicado` for false, o artigo fica fora do sitemap e com noindex,
 *   e nenhuma página publicada aponta para ele.
 */
export type ItemLista = { titulo?: string; texto: string };

export type Bloco =
  | { tipo: "paragrafo"; texto: string }
  | { tipo: "lista"; itens: ItemLista[]; numerada?: boolean };

export type SecaoArtigo = { titulo: string; blocos: Bloco[] };

export type Artigo = {
  slug: string;
  titulo: string;
  /** Aparece na lista do blog e abaixo do título. */
  resumo: string;
  descricaoMeta?: string;
  /** Datas ISO (AAAA-MM-DD). Ao publicar, ajustar para o dia da publicação. */
  publicadoEm: string;
  atualizadoEm?: string;
  /** Enquanto false, fica fora do sitemap, com noindex e fora da lista publicada. */
  publicado: boolean;
  introducao: string[];
  secoes: SecaoArtigo[];
  faq?: FAQItem[];
  /** Slugs de lib/content/cidades.ts e empreendimentos.ts citados no fim. */
  cidades?: string[];
  empreendimentos?: string[];
  /** Slugs de outros artigos do blog. */
  relacionados?: string[];
};

const EMPREENDIMENTOS_MATEUS_LEME = ["estrela-do-sul", "santa-clara"];

export const artigos: Artigo[] = [
  {
    slug: "o-que-conferir-antes-de-comprar-um-lote",
    titulo: "O que conferir antes de comprar um lote",
    resumo:
      "Matrícula, registro do loteamento, IPTU, contrato e regras de construção: o que olhar em cada documento antes de assinar.",
    publicadoEm: "2026-11-30",
    publicado: false,
    introducao: [
      "Comprar um lote começa pela escolha do lugar, mas a decisão fica completa com a documentação. Cinco pontos respondem às dúvidas mais comuns: de quem é o lote, se o loteamento pode vender, se há imposto em atraso, o que o contrato diz e o que pode ser construído.",
      "Este guia explica o que olhar em cada um deles e onde conseguir a informação.",
    ],
    secoes: [
      {
        titulo: "1. Matrícula atualizada do lote",
        blocos: [
          // Código Civil (Lei 10.406/2002), art. 1.245 e §1º:
          // https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm
          // (consultado em 30/11/2026).
          {
            tipo: "paragrafo",
            texto: "A matrícula é a ficha do imóvel no Cartório de Registro de Imóveis. Nela ficam a descrição do lote, as medidas, quem é o proprietário e tudo o que foi registrado sobre ele ao longo do tempo.",
          },
          {
            tipo: "paragrafo",
            texto: "Pelo Código Civil, a propriedade de um imóvel se transfere com o registro do título no Registro de Imóveis (art. 1.245). Por isso a matrícula é o documento que mostra quem é o dono.",
          },
          {
            tipo: "lista",
            itens: [
              { titulo: "Onde pedir", texto: "No Cartório de Registro de Imóveis responsável pela região do lote. Confira com o cartório as formas de pedido e o valor da certidão." },
              { titulo: "O que conferir", texto: "Se o nome do proprietário é o de quem está vendendo, se a área e as medidas batem com o que foi apresentado e se há anotações como hipoteca ou penhora." },
              { titulo: "Por que recente", texto: "A certidão mostra a situação do dia em que foi emitida. Uma certidão recente traz os registros mais novos." },
            ],
          },
        ],
      },
      {
        titulo: "2. Registro do loteamento",
        blocos: [
          // Lei 6.766/1979, arts. 18 e 37:
          // https://www.planalto.gov.br/ccivil_03/leis/l6766.htm (consultado em 30/11/2026).
          {
            tipo: "paragrafo",
            texto: "Depois de aprovar o projeto na prefeitura, o loteador precisa registrar o loteamento no Cartório de Registro de Imóveis (Lei 6.766/1979, art. 18). A mesma lei proíbe vender ou prometer vender lote de loteamento que não esteja registrado (art. 37).",
          },
          {
            tipo: "lista",
            itens: [
              { texto: "Peça o número do registro do loteamento e a data." },
              { texto: "Pergunte qual foi o ato da prefeitura que aprovou o projeto." },
              { texto: "Confira se o lote que você escolheu aparece no loteamento registrado, com a mesma quadra e o mesmo número." },
            ],
          },
        ],
      },
      {
        titulo: "3. Débitos de IPTU",
        blocos: [
          // Código Tributário Nacional (Lei 5.172/1966), art. 130:
          // https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm (consultado em 30/11/2026).
          {
            tipo: "paragrafo",
            texto: "Pelo Código Tributário Nacional, impostos sobre a propriedade do imóvel, como o IPTU, passam para quem compra, a não ser que o título traga a prova de que estão pagos (art. 130).",
          },
          {
            tipo: "paragrafo",
            texto: "Antes de assinar, peça na prefeitura da cidade do lote a certidão de débitos do imóvel. Se o lote ainda não tiver inscrição própria no cadastro da prefeitura, pergunte como a cobrança é feita até a inscrição sair.",
          },
        ],
      },
      {
        titulo: "4. Contrato e condições por escrito",
        blocos: [
          // Lei 6.766/1979, art. 26, incisos I a VII:
          // https://www.planalto.gov.br/ccivil_03/leis/l6766.htm (consultado em 30/11/2026).
          {
            tipo: "paragrafo",
            texto: "Em loteamento, a Lei 6.766/1979 define o que o contrato de compra e venda precisa trazer, no mínimo (art. 26):",
          },
          {
            tipo: "lista",
            itens: [
              { texto: "Nome, documentos, estado civil e endereço de quem compra e de quem vende." },
              { texto: "Nome e localização do loteamento, com o número e a data do registro." },
              { texto: "Descrição do lote: área, confrontações e outras características." },
              { texto: "Preço, prazo, forma e local de pagamento e o valor do sinal." },
              { texto: "Juros sobre o saldo em aberto e sobre parcelas atrasadas, e a multa, que não pode passar de 10% do débito." },
              { texto: "Quem paga os impostos e as taxas do lote." },
              { texto: "As restrições urbanísticas do loteamento." },
            ],
          },
          {
            tipo: "paragrafo",
            texto: "Leia o contrato inteiro antes de assinar e peça explicação sobre qualquer cláusula que não estiver clara, em especial as regras de reajuste das parcelas.",
          },
        ],
      },
      {
        titulo: "5. Regras de construção",
        blocos: [
          {
            tipo: "paragrafo",
            texto: "O que pode ser construído no lote depende das leis da cidade e das restrições do próprio loteamento. Elas definem, por exemplo, os recuos, a parte do terreno que pode ser ocupada e o uso permitido, como moradia ou comércio.",
          },
          {
            tipo: "paragrafo",
            texto: "Se você já tem um projeto em mente, confira na prefeitura se ele cabe no lote antes de fechar. Um arquiteto ou engenheiro também ajuda nessa leitura.",
          },
        ],
      },
      {
        titulo: "Como a Avanz ajuda",
        blocos: [
          {
            tipo: "paragrafo",
            texto: "Nos loteamentos atendidos pela Avanz em Mateus Leme, o pagamento é feito direto com a loteadora. Durante o pagamento, você assina um contrato particular de compra e venda, e a escritura é transferida para o seu nome após a quitação total do lote.",
          },
          {
            tipo: "paragrafo",
            texto: "Se tiver dúvida sobre algum ponto desta lista, o consultor explica no atendimento.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Onde peço a certidão de matrícula do lote?",
        a: "No Cartório de Registro de Imóveis responsável pela região onde fica o lote. Confira com o cartório as formas de pedido e o valor.",
      },
      {
        q: "Loteamento sem registro pode vender lotes?",
        a: "Não. A Lei 6.766/1979 proíbe vender ou prometer vender lote de loteamento que não esteja registrado (art. 37).",
      },
      {
        q: "Débito de IPTU passa para quem compra o lote?",
        a: "Sim. Pelo Código Tributário Nacional, os impostos sobre a propriedade do imóvel passam para quem compra, a não ser que o título traga a prova de que estão pagos (art. 130). Por isso vale pedir a certidão de débitos na prefeitura antes de assinar.",
      },
    ],
    cidades: ["mateus-leme"],
    empreendimentos: EMPREENDIMENTOS_MATEUS_LEME,
    relacionados: ["contrato-de-compra-e-venda-e-escritura", "como-escolher-o-lote"],
  },
  {
    slug: "financiamento-direto-com-a-loteadora-ou-bancario",
    titulo: "Financiamento direto com a loteadora ou financiamento bancário",
    resumo:
      "Como funciona cada forma de pagamento, o que muda na aprovação e no contrato, e o que comparar antes de decidir.",
    publicadoEm: "2026-11-30",
    publicado: false,
    introducao: [
      "Existem dois caminhos comuns para parcelar a compra de um lote: pagar direto à loteadora ou contratar um financiamento no banco. Os dois levam ao lote no seu nome, mas a aprovação, o contrato e o momento da escritura são diferentes.",
    ],
    secoes: [
      {
        titulo: "Pagamento direto com a loteadora",
        blocos: [
          {
            tipo: "paragrafo",
            texto: "A entrada e as parcelas são acertadas com a própria loteadora, que recebe os pagamentos. Não há análise de banco.",
          },
          {
            tipo: "paragrafo",
            texto: "Durante o pagamento, você assina um contrato particular de compra e venda. A escritura é transferida para o seu nome após a quitação total do lote.",
          },
        ],
      },
      {
        titulo: "Financiamento bancário",
        blocos: [
          {
            tipo: "paragrafo",
            texto: "O banco analisa o seu cadastro e a sua renda, avalia o imóvel e, se aprovar, paga o vendedor. A partir daí, as parcelas são pagas ao banco e, em geral, o imóvel fica como garantia do financiamento até a quitação.",
          },
          {
            tipo: "paragrafo",
            texto: "Cada banco tem as próprias regras de prazo, de valor financiado e de quanto da renda a parcela pode ocupar. Confira as condições com o banco na hora da simulação.",
          },
        ],
      },
      {
        titulo: "O que muda entre os dois",
        blocos: [
          {
            tipo: "lista",
            itens: [
              { titulo: "Aprovação", texto: "No pagamento direto, não há análise de banco. No financiamento bancário, o crédito depende da aprovação do banco." },
              { titulo: "Com quem você paga", texto: "No pagamento direto, com a loteadora. No financiamento, com o banco." },
              { titulo: "Contrato", texto: "No pagamento direto, um contrato particular de compra e venda com a loteadora. No financiamento, um contrato com o banco, com o imóvel como garantia." },
              { titulo: "Escritura", texto: "No pagamento direto, a escritura passa para o seu nome após a quitação. No financiamento, siga o que o contrato do banco define." },
            ],
          },
        ],
      },
      {
        titulo: "O que comparar antes de decidir",
        blocos: [
          {
            tipo: "lista",
            itens: [
              { texto: "O valor da entrada e se ela pode ser parcelada." },
              { texto: "O valor das parcelas e o prazo total." },
              { texto: "As regras de reajuste das parcelas, escritas no contrato." },
              { texto: "O valor total que você vai pagar até o fim." },
              { texto: "Os custos de cartório e de impostos na transferência, que existem nos dois caminhos." },
            ],
          },
          {
            tipo: "paragrafo",
            texto: "Peça a simulação por escrito e compare os números com calma, com a sua renda e os seus planos para o lote.",
          },
        ],
      },
      {
        titulo: "Como é na Avanz",
        blocos: [
          {
            tipo: "paragrafo",
            texto: "Nos loteamentos atendidos pela Avanz em Mateus Leme, o pagamento é feito direto com a loteadora, sem análise de banco. A aprovação bancária só é necessária em compras pelo Minha Casa, Minha Vida.",
          },
          {
            tipo: "paragrafo",
            texto: "O consultor apresenta a simulação para o seu caso, com entrada e parcelas dentro da sua capacidade.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Preciso de aprovação do banco para comprar lote com a Avanz?",
        a: "Nos loteamentos atendidos pela Avanz em Mateus Leme, não. O pagamento é feito direto com a loteadora, sem análise de banco. A aprovação bancária só é necessária em compras pelo Minha Casa, Minha Vida.",
      },
      {
        q: "Posso usar o FGTS no pagamento direto com a loteadora?",
        a: "Não na compra do lote. Depois de quitar o lote, o FGTS pode ser usado na construção, junto com financiamento bancário. O consultor explica o seu caso.",
      },
      {
        q: "Quando a escritura sai no meu nome?",
        a: "No pagamento direto, você assina um contrato particular de compra e venda durante o pagamento, e a escritura é transferida para o seu nome após a quitação total do lote.",
      },
    ],
    cidades: ["mateus-leme"],
    empreendimentos: EMPREENDIMENTOS_MATEUS_LEME,
    relacionados: ["fgts-na-compra-do-lote-e-na-construcao", "contrato-de-compra-e-venda-e-escritura"],
  },
  {
    // Regras do FGTS na moradia, da página "Utilização do FGTS na Casa Própria":
    // https://www.caixa.gov.br/voce/habitacao/Paginas/utilizacao-fgts.aspx
    // e da linha "Aquisição de terreno e construção":
    // https://www.caixa.gov.br/voce/habitacao/financiamento/aquisicao-terreno-construcao/Paginas/default.aspx
    // (ambas consultadas em 30/11/2026). O texto não cita o nome do banco, por
    // causa da regra de não citar marca de terceiro.
    slug: "fgts-na-compra-do-lote-e-na-construcao",
    titulo: "FGTS na compra do lote e na construção",
    resumo:
      "Quando o FGTS pode entrar, quando não pode, e quais condições o trabalhador precisa cumprir para usar o saldo na moradia.",
    publicadoEm: "2026-11-30",
    publicado: false,
    introducao: [
      "O FGTS pode ajudar a realizar a casa própria, mas tem regras de uso. Uma delas afeta diretamente quem está comprando um lote: o saldo não pode ser usado para comprar só o terreno.",
    ],
    secoes: [
      {
        titulo: "Dá para usar o FGTS para comprar só o lote?",
        blocos: [
          {
            tipo: "paragrafo",
            texto: "Não. Pelas regras de uso do FGTS na moradia, o saldo não pode ser usado para comprar terreno sem construção ao mesmo tempo.",
          },
          {
            tipo: "paragrafo",
            texto: "O FGTS entra quando há construção de moradia junto. Existem dois casos.",
          },
        ],
      },
      {
        titulo: "Quando o FGTS pode entrar",
        blocos: [
          {
            tipo: "lista",
            itens: [
              { titulo: "Compra do terreno com construção", texto: "Num financiamento que inclui a compra do terreno e a construção da casa, o FGTS pode fazer parte do pagamento." },
              { titulo: "Construção em terreno próprio", texto: "Para construir sem comprar o terreno no mesmo contrato, o terreno precisa estar registrado no seu nome." },
            ],
          },
          {
            tipo: "paragrafo",
            texto: "Nos dois casos, o imóvel precisa ser residencial, e as condições do financiamento são definidas pelo banco depois da análise do seu cadastro.",
          },
        ],
      },
      {
        titulo: "Condições para usar o FGTS na moradia",
        blocos: [
          {
            tipo: "lista",
            itens: [
              { texto: "Ter pelo menos três anos de trabalho sob o regime do FGTS, somando todos os períodos, seguidos ou não, na mesma empresa ou em empresas diferentes." },
              { texto: "Não ter financiamento ativo no Sistema Financeiro da Habitação (SFH) em nenhum lugar do país." },
              { texto: "Não ser proprietário, possuidor, promitente comprador, usufrutuário ou cessionário de imóvel residencial urbano, pronto ou em construção, na cidade onde mora ou onde trabalha, nem nas cidades vizinhas e nas da mesma região metropolitana." },
              { texto: "O imóvel precisa ter valor de avaliação de até R$ 2.250.000,00." },
              { texto: "Não ter usado o FGTS em outra compra de imóvel há menos de três anos, contados do registro na matrícula." },
            ],
          },
          {
            tipo: "paragrafo",
            texto: "Essas regras são do Conselho Curador do FGTS e podem mudar. Confira as condições com o banco na hora de contratar.",
          },
        ],
      },
      {
        titulo: "Como fica na compra com a Avanz",
        blocos: [
          {
            tipo: "paragrafo",
            texto: "Nos loteamentos atendidos pela Avanz em Mateus Leme, o pagamento do lote é feito direto com a loteadora. Por isso, o FGTS não entra na compra do lote.",
          },
          {
            tipo: "paragrafo",
            texto: "Depois de quitar o lote, com a escritura no seu nome e registrada, o FGTS pode ser usado na construção, junto com financiamento bancário. O consultor explica o seu caso.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Posso usar o FGTS para pagar as parcelas do lote?",
        a: "Não. Pelas regras do FGTS, o saldo não pode ser usado para comprar terreno sem construção ao mesmo tempo.",
      },
      {
        q: "Depois de quitar o lote, posso usar o FGTS para construir?",
        a: "Sim, desde que o lote esteja registrado no seu nome e você cumpra as condições de uso do FGTS na moradia. O uso é feito junto com um financiamento bancário para a construção.",
      },
      {
        q: "Quanto tempo de trabalho preciso ter para usar o FGTS?",
        a: "Pelo menos três anos sob o regime do FGTS, somando todos os períodos, seguidos ou não, na mesma empresa ou em empresas diferentes.",
      },
    ],
    cidades: ["mateus-leme"],
    empreendimentos: EMPREENDIMENTOS_MATEUS_LEME,
    relacionados: ["financiamento-direto-com-a-loteadora-ou-bancario", "contrato-de-compra-e-venda-e-escritura"],
  },
  {
    // Lei 6.766/1979, arts. 25 e 26: https://www.planalto.gov.br/ccivil_03/leis/l6766.htm
    // Código Civil, art. 1.245: https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm
    // Constituição, art. 156, II (ITBI): https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm
    // (todas consultadas em 30/11/2026). Fica de fora o art. 26, §6º da Lei
    // 6.766 (contrato quitado vale como título para registro): muda a
    // explicação "escritura após a quitação" e depende de decisão do Igor.
    slug: "contrato-de-compra-e-venda-e-escritura",
    titulo: "Contrato de compra e venda e escritura: quando o lote passa para o seu nome",
    resumo:
      "A diferença entre o contrato particular, a escritura e o registro, e em que momento cada um acontece na compra parcelada.",
    publicadoEm: "2026-11-30",
    publicado: false,
    introducao: [
      "Na compra parcelada de um lote, três documentos aparecem em momentos diferentes: o contrato de compra e venda, a escritura e o registro no cartório. Entender cada um ajuda a saber o que você tem em mãos em cada fase do pagamento.",
    ],
    secoes: [
      {
        titulo: "O contrato de compra e venda",
        blocos: [
          {
            tipo: "paragrafo",
            texto: "É o documento assinado no início, entre você e a loteadora. Ele traz o lote, o preço, a entrada, as parcelas e as demais condições da compra.",
          },
          {
            tipo: "paragrafo",
            texto: "Em loteamento, a Lei 6.766/1979 diz que esses contratos são irretratáveis, ou seja, não admitem arrependimento de nenhuma das partes, e que, quando registrados, dão ao comprador um direito que vale perante terceiros (art. 25). A mesma lei lista o que o contrato precisa conter (art. 26).",
          },
        ],
      },
      {
        titulo: "A escritura e o registro",
        blocos: [
          {
            tipo: "paragrafo",
            texto: "A escritura é o documento que formaliza a transferência do imóvel para o comprador. Depois dela vem o registro no Cartório de Registro de Imóveis, que anota a transferência na matrícula do lote.",
          },
          {
            tipo: "paragrafo",
            texto: "Pelo Código Civil, é o registro que transfere a propriedade (art. 1.245). Enquanto ele não é feito, quem vendeu continua constando como dono na matrícula.",
          },
        ],
      },
      {
        titulo: "Passo a passo na compra parcelada",
        blocos: [
          {
            tipo: "lista",
            numerada: true,
            itens: [
              { titulo: "Assinatura do contrato", texto: "Você assina o contrato particular de compra e venda com a loteadora." },
              { titulo: "Pagamento", texto: "Você paga a entrada e as parcelas nas datas combinadas no contrato." },
              { titulo: "Quitação", texto: "Com a última parcela paga, a compra está quitada." },
              { titulo: "Escritura", texto: "A escritura é transferida para o seu nome." },
              { titulo: "Registro", texto: "A transferência é registrada na matrícula do lote, no Cartório de Registro de Imóveis." },
            ],
          },
        ],
      },
      {
        titulo: "Custos da transferência",
        blocos: [
          {
            tipo: "paragrafo",
            texto: "A transferência de imóvel tem custos de cartório e o ITBI, imposto sobre a transmissão de imóveis cobrado pela prefeitura (Constituição Federal, art. 156, II). O valor e a forma de pagamento variam de cidade para cidade.",
          },
          {
            tipo: "paragrafo",
            texto: "Confira na prefeitura da cidade do lote como o ITBI é calculado e, no cartório, o valor da escritura e do registro. Confira no contrato quem fica responsável por cada custo.",
          },
        ],
      },
      {
        titulo: "Como é na Avanz",
        blocos: [
          {
            tipo: "paragrafo",
            texto: "Nos loteamentos atendidos pela Avanz em Mateus Leme, durante o pagamento você assina um contrato particular de compra e venda. A escritura é transferida para o seu nome após a quitação total do lote.",
          },
          {
            tipo: "paragrafo",
            texto: "Depois de assinar o contrato, você já pode começar a obra.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "O contrato de compra e venda já deixa o lote no meu nome?",
        a: "Não. O contrato formaliza a compra. Pelo Código Civil, a propriedade passa para o seu nome com o registro no Cartório de Registro de Imóveis (art. 1.245).",
      },
      {
        q: "Posso começar a construir antes da escritura?",
        a: "Nos loteamentos atendidos pela Avanz em Mateus Leme, sim. Depois de assinar o contrato, você já pode começar a obra.",
      },
      {
        q: "O que é o ITBI?",
        a: "É o imposto sobre a transmissão de imóveis, cobrado pela prefeitura (Constituição Federal, art. 156, II). Confira na prefeitura da cidade do lote como ele é calculado.",
      },
    ],
    cidades: ["mateus-leme"],
    empreendimentos: EMPREENDIMENTOS_MATEUS_LEME,
    relacionados: ["o-que-conferir-antes-de-comprar-um-lote", "fgts-na-compra-do-lote-e-na-construcao"],
  },
  {
    // Lei 6.766/1979, art. 2º, §5º (infraestrutura básica) e art. 4º, II
    // (área e frente mínimas): https://www.planalto.gov.br/ccivil_03/leis/l6766.htm
    // (consultado em 30/11/2026).
    slug: "como-escolher-o-lote",
    titulo: "Como escolher o lote: tamanho, topografia e infraestrutura",
    resumo:
      "Como pensar o tamanho a partir do projeto, o que muda entre lote plano, em aclive e em declive, e qual infraestrutura conferir.",
    publicadoEm: "2026-11-30",
    publicado: false,
    introducao: [
      "Dois lotes do mesmo tamanho podem servir a planos bem diferentes. O que define a escolha é o que você quer fazer com o terreno: morar, construir para alugar ou guardar para revender no futuro.",
      "Três pontos ajudam a comparar: o tamanho, a topografia e a infraestrutura em volta.",
    ],
    secoes: [
      {
        titulo: "Tamanho do lote",
        blocos: [
          {
            tipo: "paragrafo",
            texto: "Comece pelo projeto. Quantos quartos, garagem, quintal, área de lazer: cada item ocupa espaço, e as leis da cidade definem quanto do terreno pode ser construído e quais recuos respeitar.",
          },
          {
            tipo: "paragrafo",
            texto: "Pela Lei 6.766/1979, o lote em loteamento tem, como regra geral, área mínima de 125 m² e frente mínima de 5 metros (art. 4º, II). A cidade pode exigir mais. Confira na prefeitura as regras para o bairro do lote.",
          },
          {
            tipo: "lista",
            itens: [
              { texto: "Uma casa térrea ocupa mais terreno do que uma casa de dois andares com a mesma área construída." },
              { texto: "Para construir e alugar, confira se as regras da cidade permitem mais de uma moradia no mesmo lote." },
              { texto: "Para comércio ou galpão, confira o uso permitido no zoneamento da prefeitura." },
            ],
          },
        ],
      },
      {
        titulo: "Topografia: plano, aclive ou declive",
        blocos: [
          {
            tipo: "lista",
            itens: [
              { titulo: "Lote plano", texto: "Fica no nível da rua. Costuma facilitar o projeto e o acesso de carro e de pedestres." },
              { titulo: "Lote em aclive", texto: "Sobe a partir da rua. Permite projetos com a casa num nível mais alto e garagem embaixo, e pode ganhar vista." },
              { titulo: "Lote em declive", texto: "Desce a partir da rua. Permite projetos com a casa em níveis, com a entrada pela rua e os ambientes abaixo dela." },
            ],
          },
          {
            tipo: "paragrafo",
            texto: "Cada tipo pede um projeto diferente, e o desnível muda o que entra no orçamento da obra, como movimento de terra, muros e escadas. Leve as medidas do lote a um arquiteto ou engenheiro antes de fechar o projeto.",
          },
        ],
      },
      {
        titulo: "Infraestrutura",
        blocos: [
          {
            tipo: "paragrafo",
            texto: "A Lei 6.766/1979 define como infraestrutura básica de um loteamento o escoamento da água da chuva, a iluminação pública, o esgoto, a água potável, a energia elétrica e as vias de circulação (art. 2º, §5º).",
          },
          {
            tipo: "lista",
            itens: [
              { texto: "Quais desses itens já funcionam no local e quais estão em implantação." },
              { texto: "Se há internet disponível na rua do lote." },
              { texto: "A distância até comércio, escolas, posto de saúde e transporte." },
              { texto: "O caminho de acesso: estradas e ruas até o loteamento." },
            ],
          },
        ],
      },
      {
        titulo: "Visite antes de decidir",
        blocos: [
          {
            tipo: "paragrafo",
            texto: "Ver o lote de perto mostra o que a foto não mostra: o desnível real, a vizinhança, o sol ao longo do dia e o caminho até o centro.",
          },
          {
            tipo: "paragrafo",
            texto: "Na Avanz, a visita é agendada pelo WhatsApp. Um consultor acompanha você até o lote, mostra a infraestrutura e a vizinhança e tira dúvidas no local, sem compromisso de compra.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Qual o tamanho mínimo de um lote?",
        a: "Pela Lei 6.766/1979, o lote em loteamento tem, como regra geral, área mínima de 125 m² e frente mínima de 5 metros (art. 4º, II). A cidade pode exigir mais. Confira na prefeitura.",
      },
      {
        q: "Lote em aclive ou em declive é pior que lote plano?",
        a: "Não necessariamente. Cada tipo pede um projeto diferente. O desnível muda o que entra no orçamento da obra, e um arquiteto ou engenheiro ajuda a avaliar o seu caso.",
      },
      {
        q: "Como funciona a visita ao lote?",
        a: "Agendamos pelo WhatsApp. Um consultor acompanha você até o lote, mostra a infraestrutura e a vizinhança e tira dúvidas no local, sem compromisso de compra.",
      },
    ],
    cidades: ["mateus-leme"],
    empreendimentos: EMPREENDIMENTOS_MATEUS_LEME,
    relacionados: ["o-que-conferir-antes-de-comprar-um-lote", "financiamento-direto-com-a-loteadora-ou-bancario"],
  },
];

/** O blog (lista, menu e sitemap) só aparece com ao menos um artigo publicado. */
export const blogPublicado = artigos.some((a) => a.publicado);

export function artigoPath(a: Artigo): string {
  return `/blog/${a.slug}`;
}

export function getArtigo(slug: string): Artigo | undefined {
  return artigos.find((a) => a.slug === slug);
}

/** Blog publicado lista só os publicados; em prévia, lista todos os rascunhos. */
export function artigosDaLista(): Artigo[] {
  return artigos.filter((a) => a.publicado || !blogPublicado);
}

/** Página publicada não aponta para prévia: mesma regra de cidades.ts. */
function visivel(origem: Artigo, destino: { publicado: boolean }): boolean {
  return destino.publicado || !origem.publicado;
}

export function linksDoArtigo(a: Artigo): { label: string; href: string }[] {
  const cs = cidades
    .filter((c) => a.cidades?.includes(c.slug) && visivel(a, c))
    .map((c) => ({ label: `Lotes em ${c.nome}`, href: cidadePath(c) }));
  const es = empreendimentos
    .filter((e) => a.empreendimentos?.includes(e.slug) && visivel(a, e))
    .map((e) => ({ label: `Lotes no ${e.nome}`, href: `/empreendimentos/${e.slug}` }));
  return [...cs, ...es];
}

export function artigosRelacionados(a: Artigo): Artigo[] {
  return (a.relacionados ?? [])
    .map(getArtigo)
    .filter((r): r is Artigo => Boolean(r) && visivel(a, r!));
}

export function formatarData(iso: string): string {
  return new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
}
