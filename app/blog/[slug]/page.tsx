import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloating } from "@/components/layout/WhatsAppFloating";
import { FAQ } from "@/components/shared/FAQ";
import { FinalCTA } from "@/components/shared/FinalCTA";
import { Icon } from "@/components/ui/Icon";
import {
  artigoPath,
  artigos,
  artigosRelacionados,
  formatarData,
  getArtigo,
  linksDoArtigo,
  type Artigo,
  type Bloco,
} from "@/lib/content/blog";
import { SITE_NAME, SITE_URL, absoluteUrl, metaDescription } from "@/lib/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return artigos.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = getArtigo(slug);
  if (!a) return {};
  const description = metaDescription(a.descricaoMeta ?? a.resumo);
  return {
    title: { absolute: `${a.titulo} | Avanz Imóveis` },
    description,
    alternates: { canonical: artigoPath(a) },
    robots: a.publicado ? undefined : { index: false, follow: true },
    openGraph: {
      type: "article",
      title: a.titulo,
      description,
      url: artigoPath(a),
      publishedTime: a.publicadoEm,
      modifiedTime: a.atualizadoEm ?? a.publicadoEm,
    },
  };
}

function articleJsonLd(a: Artigo) {
  const avanz = { "@type": "Organization", name: SITE_NAME, url: SITE_URL };
  return [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: a.titulo,
      description: metaDescription(a.descricaoMeta ?? a.resumo),
      datePublished: a.publicadoEm,
      dateModified: a.atualizadoEm ?? a.publicadoEm,
      inLanguage: "pt-BR",
      mainEntityOfPage: absoluteUrl(artigoPath(a)),
      author: avanz,
      publisher: {
        ...avanz,
        logo: { "@type": "ImageObject", url: absoluteUrl("/logo.png") },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog") },
        { "@type": "ListItem", position: 3, name: a.titulo, item: absoluteUrl(artigoPath(a)) },
      ],
    },
  ];
}

export default async function ArtigoPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const a = getArtigo(slug);
  if (!a) notFound();

  const links = linksDoArtigo(a);
  const relacionados = artigosRelacionados(a);
  const data = a.atualizadoEm ?? a.publicadoEm;
  const msg = `Olá! Vim pelo site da Avanz. Li o artigo "${a.titulo}" e quero tirar uma dúvida.`;

  return (
    <>
      <Header />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd(a)) }}
      />
      <main>
        {/* 01 · Hero */}
        <section className="bg-navy text-white">
          <div className="container-content py-16 sm:py-20">
            <nav aria-label="Trilha" className="flex min-w-0 gap-1 whitespace-nowrap text-xs text-white/60">
              <Link href="/" className="shrink-0 hover:text-white">Início</Link>
              <span aria-hidden className="shrink-0">›</span>
              <Link href="/blog" className="shrink-0 hover:text-white">Blog</Link>
              <span aria-hidden className="shrink-0">›</span>
              <span title={a.titulo} className="min-w-0 truncate text-white/80">{a.titulo}</span>
            </nav>
            <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="eyebrow !text-orange-bright">Guia</span>
              {!a.publicado && (
                <span className="rounded-pill bg-orange-soft px-2.5 py-0.5 text-xs font-semibold uppercase tracking-widest text-orange-deep">
                  Rascunho
                </span>
              )}
            </p>
            <h1 className="mt-3 max-w-3xl text-balance font-display text-3xl font-bold leading-[1.1] text-white sm:text-5xl">
              {a.titulo}
            </h1>
            <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-white/80">
              {a.resumo}
            </p>
            <p className="mt-6 text-sm text-white/60">
              {a.atualizadoEm ? "Atualizado em " : "Publicado em "}
              <time dateTime={data}>{formatarData(data)}</time> · {SITE_NAME}
            </p>
          </div>
        </section>

        {/* 02 · Artigo */}
        <article className="bg-white">
          <div className="container-content py-16 sm:py-20">
            <div className="max-w-3xl">
              {a.introducao.map((p) => (
                <p key={p} className="mt-5 text-pretty text-base leading-relaxed text-ink first:mt-0 sm:text-lg">
                  {p}
                </p>
              ))}
              {a.secoes.map((s) => (
                <section key={s.titulo} className="mt-12">
                  <h2 className="text-balance font-display text-2xl font-bold leading-tight sm:text-3xl">
                    {s.titulo}
                  </h2>
                  {s.blocos.map((b, i) => (
                    <BlocoArtigo key={i} bloco={b} />
                  ))}
                </section>
              ))}
            </div>

            <div className="mt-14 flex max-w-3xl flex-col items-start justify-between gap-4 rounded-card border border-line bg-offwhite p-6 sm:flex-row sm:items-center">
              <p className="text-pretty font-display text-lg font-semibold text-navy">
                Quer conversar sobre o seu caso?
              </p>
              <a
                href={buildWhatsAppLink(msg)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary whitespace-nowrap text-sm max-[399px]:px-5"
              >
                <Icon name="whatsapp" size={16} className="shrink-0" />
                Falar no WhatsApp
              </a>
            </div>
          </div>
        </article>

        {/* 03 · Perguntas frequentes */}
        {a.faq?.length ? (
          <section className="bg-offwhite">
            <div className="container-content py-20">
              <span className="eyebrow">Perguntas frequentes</span>
              <h2 className="section-title mt-3 text-balance">Dúvidas sobre o tema</h2>
              <div className="mt-10 max-w-3xl">
                <FAQ items={a.faq} />
              </div>
            </div>
          </section>
        ) : null}

        {/* 04 · Leia também */}
        {relacionados.length ? (
          <section className={a.faq?.length ? "bg-white" : "bg-offwhite"}>
            <div className="container-content py-20">
              <span className="eyebrow">Leia também</span>
              <h2 className="section-title mt-3 text-balance">Outros guias</h2>
              <ul className="mt-10 grid gap-6 md:grid-cols-2">
                {relacionados.map((r) => (
                  <li key={r.slug} className="min-w-0">
                    <Link
                      href={artigoPath(r)}
                      className="group flex h-full flex-col rounded-card border border-line bg-offwhite p-6 transition hover:-translate-y-0.5 hover:border-orange/40 hover:shadow-card"
                    >
                      <h3 className="text-balance font-display text-lg font-semibold text-navy">{r.titulo}</h3>
                      <p className="mt-2 text-pretty text-sm leading-relaxed text-muted">{r.resumo}</p>
                      <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-orange-deep group-hover:text-orange">
                        Ler o artigo
                        <Icon name="arrow-right" size={16} />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        {/* 05 · CTA final + links internos */}
        <FinalCTA
          title="Procurando lote na Região Metropolitana de BH?"
          body="Conte seu objetivo e o consultor tira suas dúvidas pelo WhatsApp."
          ctaLabel="Falar no WhatsApp"
          ctaMessage={msg}
        />
        {links.length ? (
          <nav aria-label="Veja também" className="bg-navy-3">
            <div className="container-content flex flex-wrap gap-x-6 gap-y-2 pb-10 text-sm text-white/70">
              <span className="text-white/50">Veja também:</span>
              {links.map((l) => (
                <Link key={l.href} href={l.href} className="underline hover:text-white">
                  {l.label}
                </Link>
              ))}
            </div>
          </nav>
        ) : null}
      </main>
      <Footer />
      <WhatsAppFloating message={msg} />
    </>
  );
}

function BlocoArtigo({ bloco }: { bloco: Bloco }) {
  if (bloco.tipo === "paragrafo") {
    return (
      <p className="mt-5 text-pretty text-base leading-relaxed text-ink sm:text-lg">{bloco.texto}</p>
    );
  }
  const Lista = bloco.numerada ? "ol" : "ul";
  const comTitulo = bloco.itens.some((i) => i.titulo);
  return (
    <Lista className={`mt-6 grid gap-3 ${comTitulo ? "" : "pl-1"}`}>
      {bloco.itens.map((item, i) =>
        comTitulo ? (
          <li key={item.texto} className="flex min-w-0 gap-4 rounded-card border border-line bg-offwhite p-5">
            {bloco.numerada && (
              <span className="shrink-0 font-display text-sm font-bold text-orange-deep">
                {String(i + 1).padStart(2, "0")}
              </span>
            )}
            <div className="min-w-0">
              {item.titulo && (
                <h3 className="text-balance font-display text-base font-semibold text-navy">{item.titulo}</h3>
              )}
              <p className="mt-1 text-pretty text-sm leading-relaxed text-muted sm:text-base">{item.texto}</p>
            </div>
          </li>
        ) : (
          <li key={item.texto} className="flex min-w-0 gap-3 text-base leading-relaxed text-ink">
            <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange/10 text-orange-deep">
              {bloco.numerada ? (
                <span className="text-xs font-bold">{i + 1}</span>
              ) : (
                <Icon name="check" size={14} />
              )}
            </span>
            <span className="min-w-0 text-pretty">{item.texto}</span>
          </li>
        ),
      )}
    </Lista>
  );
}
