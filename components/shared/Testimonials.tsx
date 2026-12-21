import type { Depoimento } from "@/lib/content/types";
import { Icon } from "@/components/ui/Icon";
import { AVALIACOES_GOOGLE_URL } from "@/lib/content/institucional";

type Props = {
  depoimentos: Depoimento[];
  eyebrow?: string;
  title?: React.ReactNode;
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function Testimonials({
  depoimentos,
  eyebrow = "Histórias reais",
  title = (
    <>
      Quem decidiu com a Avanz, decidiu com{" "}
      <span className="text-orange">clareza</span>.
    </>
  ),
}: Props) {
  if (!depoimentos.length) return null;
  return (
    <section className="bg-white">
      <div className="container-content py-20">
        <div className="max-w-2xl">
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="section-title mt-3">{title}</h2>
        </div>
        <div
          className={`mt-12 grid gap-6 ${depoimentos.length > 1 ? "md:grid-cols-2" : "max-w-3xl"}`}
        >
          {/* Index key: every card is signed "Cliente Avanz" */}
          {depoimentos.map((d, i) => (
            <figure
              key={i}
              className="relative isolate flex min-w-0 flex-col overflow-hidden rounded-card border border-line bg-offwhite p-7 transition hover:-translate-y-0.5 hover:border-orange/40 hover:shadow-card"
            >
              {/* Decorative quote mark in the corner */}
              <span
                aria-hidden
                className="absolute right-5 top-3 select-none font-display text-6xl font-bold leading-none text-orange/35"
              >
                “
              </span>

              {/* Header: avatar + name */}
              <header className="relative z-10 flex items-center gap-3.5">
                <span
                  aria-hidden
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-orange/10 font-display text-sm font-bold text-orange-deep"
                >
                  {getInitials(d.nome)}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="font-display font-semibold text-navy">
                    {d.nome}
                  </div>
                  <div className="mt-0.5 flex min-w-0 items-center gap-1.5 text-xs text-muted">
                    {!d.estrelas && (
                      <Icon
                        name="map"
                        size={12}
                        className="shrink-0 text-orange-deep"
                      />
                    )}
                    <span className="min-w-0 truncate">{d.contexto}</span>
                  </div>
                </div>
              </header>

              {d.estrelas ? (
                <div
                  role="img"
                  aria-label={`${d.estrelas} de 5 estrelas`}
                  className="relative z-10 mt-5 flex gap-1"
                >
                  {Array.from({ length: 5 }, (_, i) => (
                    <Icon
                      key={i}
                      name="star"
                      size={16}
                      className={i < d.estrelas! ? "text-orange" : "text-line"}
                    />
                  ))}
                </div>
              ) : null}

              {/* Quote */}
              <blockquote
                className={`relative z-10 ${d.estrelas ? "mt-3" : "mt-5"} text-pretty font-display text-base font-medium leading-relaxed text-ink sm:text-lg`}
              >
                {d.quote}
              </blockquote>
            </figure>
          ))}
        </div>
        {depoimentos.some((d) => d.estrelas) && (
          <div className="mt-10 flex justify-center">
            <a
              href={AVALIACOES_GOOGLE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <Icon name="star" size={16} className="text-orange" />
              Ver as avaliações no Google
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
