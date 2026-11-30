import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloating } from "@/components/layout/WhatsAppFloating";
import { FinalCTA } from "@/components/shared/FinalCTA";
import { Icon } from "@/components/ui/Icon";
import {
  artigoPath,
  artigosDaLista,
  blogPublicado,
  formatarData,
} from "@/lib/content/blog";

export const metadata: Metadata = {
  title: { absolute: "Blog | Avanz Imóveis" },
  description:
    "Guias para comprar lote: documentação, financiamento direto com a loteadora, FGTS, contrato e escritura, e como escolher o terreno.",
  alternates: { canonical: "/blog" },
  robots: blogPublicado ? undefined : { index: false, follow: true },
};

export default function BlogPage() {
  const lista = artigosDaLista();
  const msg = "Olá! Vim pelo blog da Avanz. Quero tirar uma dúvida sobre a compra de um lote.";

  return (
    <>
      <Header />
      <main>
        <section className="bg-navy text-white">
          <div className="container-content py-16 sm:py-20">
            <nav aria-label="Trilha" className="flex min-w-0 gap-1 whitespace-nowrap text-xs text-white/60">
              <Link href="/" className="shrink-0 hover:text-white">Início</Link>
              <span aria-hidden className="shrink-0">›</span>
              <span className="min-w-0 truncate text-white/80">Blog</span>
            </nav>
            <span className="eyebrow mt-8 block !text-orange-bright">Blog</span>
            <h1 className="mt-3 max-w-3xl text-balance font-display text-4xl font-bold leading-[1.08] text-white sm:text-5xl">
              Guias para comprar seu lote
            </h1>
            <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-white/80">
              Respostas para as dúvidas que mais aparecem no atendimento: documentação,
              formas de pagamento, FGTS, contrato e escolha do terreno.
            </p>
          </div>
        </section>

        <section className="bg-offwhite">
          <div className="container-content py-20">
            <span className="eyebrow">Artigos</span>
            <h2 className="section-title mt-3 text-balance">Comece por aqui</h2>
            {lista.length ? (
              <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {lista.map((a) => (
                  <li key={a.slug} className="min-w-0">
                    <Link
                      href={artigoPath(a)}
                      className="group flex h-full flex-col rounded-card border border-line bg-white p-6 transition hover:-translate-y-0.5 hover:border-orange/40 hover:shadow-card"
                    >
                      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-widest text-muted">
                        <time dateTime={a.atualizadoEm ?? a.publicadoEm}>
                          {formatarData(a.atualizadoEm ?? a.publicadoEm)}
                        </time>
                        {!a.publicado && (
                          <span className="rounded-pill bg-orange-soft px-2 py-0.5 font-semibold text-orange-deep">
                            Rascunho
                          </span>
                        )}
                      </p>
                      <h3 className="mt-3 text-balance font-display text-xl font-semibold text-navy">
                        {a.titulo}
                      </h3>
                      <p className="mt-3 text-pretty text-sm leading-relaxed text-muted">{a.resumo}</p>
                      <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-orange-deep group-hover:text-orange">
                        Ler o artigo
                        <Icon name="arrow-right" size={16} />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-8 text-pretty text-muted">
                Em breve, novos artigos. Enquanto isso, tire suas dúvidas com um consultor.
              </p>
            )}
          </div>
        </section>

        <FinalCTA
          title="Ficou alguma dúvida?"
          body="Conte o que você procura e o consultor responde pelo WhatsApp."
          ctaLabel="Falar no WhatsApp"
          ctaMessage={msg}
        />
      </main>
      <Footer />
      <WhatsAppFloating message={msg} />
    </>
  );
}
