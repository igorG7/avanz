import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatalogoIndisponivel } from "@/components/imoveis/CatalogoIndisponivel";
import { ImovelDetalhe } from "@/components/imoveis/ImovelDetalhe";
import { getPartnerUnit, listPartnerUnits } from "@/lib/api/imoveis";
import {
  RET_PARAM,
  comRetorno,
  hrefVitrine,
  primeiro,
  type SearchParams,
} from "@/lib/imoveis/query";
import {
  NAO_INFORMADO,
  buildFichaParceiro,
  formatPreco,
  localizacaoParceiro,
  partnerHref,
  partnerUnitToCard,
  refAtendimento,
  titleCase,
} from "@/lib/imoveis/view";
import { absoluteUrl, metaDescription } from "@/lib/site";
import { openGraph } from "@/lib/og";

type Params = { developmentCode: string; id: string };

// The API serves a periodically synced copy of the partner catalog, not a live read.
function aviso(temArea: boolean): string {
  const confere = temArea ? "Topografia e documentação são confirmadas" : "Área, topografia e documentação são confirmadas";
  return `Unidade da carteira do nosso parceiro J.Lemara, atualizada a partir do acervo dele. ${confere} pelo consultor antes da visita.`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { developmentCode, id } = await params;
  const res = await getPartnerUnit(developmentCode, id);
  if (!res.ok) return { title: "Imóvel não encontrado" };

  const unidade = res.data;
  const local = localizacaoParceiro(unidade);
  const preco = unidade.price ? `, a partir de ${formatPreco(unidade.price)}` : "";
  const capa = [...unidade.photos].sort((a, b) => a.order - b.order)[0]?.url;
  // O título da origem já traz o loteamento, que também vem em `local`.
  const loteQuadra = [
    unidade.lot && `Lote ${unidade.lot}`,
    unidade.block && `Quadra ${unidade.block}`,
  ]
    .filter(Boolean)
    .join(", ");
  return {
    title:
      loteQuadra && local
        ? `${loteQuadra} em ${local}`
        : titleCase(unidade.title),
    description: metaDescription(
      `Lote ${local ? `em ${local}` : "da carteira de parceiros"}${preco}. Consulte disponibilidade e condições com a Avanz Imóveis pelo WhatsApp.`,
    ),
    alternates: {
      canonical: partnerHref(unidade.developmentCode, unidade.id),
    },
    // Hundreds of near-identical, short-lived partner pages would compete with the
    // development and city pages; search traffic should land on those instead.
    robots: { index: false, follow: true },
    openGraph: openGraph(capa ? { url: capa } : undefined),
  };
}

export default async function ParceiroPage({
  params,
  searchParams,
}: {
  params: Promise<Params>;
  searchParams: Promise<SearchParams>;
}) {
  const [{ developmentCode, id }, sp] = await Promise.all([
    params,
    searchParams,
  ]);
  const ret = primeiro(sp[RET_PARAM]);
  const voltarHref = hrefVitrine(ret, "parceiros");
  const res = await getPartnerUnit(developmentCode, id);

  if (!res.ok) {
    if (res.status === 404) notFound();
    return <CatalogoIndisponivel mensagem={res.message} />;
  }

  const unidade = res.data;
  const cidade = titleCase(unidade.city);
  const bairro = titleCase(unidade.district);
  const local = localizacaoParceiro(unidade);
  const titulo = titleCase(unidade.title);
  const ordenadas = [...unidade.photos].sort((a, b) => a.order - b.order);
  const fotos = ordenadas.map((f) => f.url);
  const legendas = ordenadas.map((f) => f.caption);

  const vizinhos = await listPartnerUnits({
    developmentCode: unidade.developmentCode,
    limit: 4,
  });
  const similares = vizinhos.ok
    ? vizinhos.data.items
        .filter((u) => u.id !== unidade.id)
        .slice(0, 3)
        .map(partnerUnitToCard)
        .map((card) => ({
          ...card,
          href: ret ? comRetorno(card.href, ret) : card.href,
        }))
    : [];

  return (
    <ImovelDetalhe
      eyebrow={local ? `Lote · ${local}` : "Lote"}
      titulo={titulo}
      breadcrumb={`${titulo} · carteira parceiros`}
      bairro={bairro || cidade || NAO_INFORMADO}
      cidade={cidade || NAO_INFORMADO}
      preco={formatPreco(unidade.price)}
      referencia={`${unidade.developmentCode}/${unidade.id}`}
      refMensagem={refAtendimento(
        { lot: unidade.lot, block: unidade.block, development: bairro || undefined },
        `${unidade.developmentCode}/${unidade.id}`,
      )}
      badge="Parceiro"
      ficha={buildFichaParceiro(unidade)}
      fotos={fotos}
      legendas={legendas}
      aviso={aviso(typeof unidade.area === "number")}
      descricaoCurta={local ? `lote em ${local}` : "lote"}
      url={absoluteUrl(partnerHref(unidade.developmentCode, unidade.id))}
      similares={similares}
      similaresTitle={bairro ? `Outras unidades em ${bairro}` : "Outras unidades do parceiro"}
      similaresIntro="Mesmo loteamento, disponibilidade confirmada com o consultor."
      voltarHref={voltarHref}
      voltarLabel="Voltar para a carteira parceiros"
    />
  );
}
