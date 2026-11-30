import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import {
  cidadePath,
  cidades,
  empreendimentosDaCidade,
} from "@/lib/content/cidades";
import { carregarLotes, resumirLotes } from "@/lib/imoveis/empreendimento";
import { formatPreco } from "@/lib/imoveis/view";

/** Atalho da home para as páginas de cidade. Some enquanto nenhuma estiver publicada. */
export async function Cidades() {
  const publicadas = cidades.filter((c) => c.publicado);
  if (!publicadas.length) return null;

  const itens = await Promise.all(
    publicadas.map(async (c) => {
      const emps = empreendimentosDaCidade(c);
      const precos = (
        await Promise.all(emps.map(async (e) => resumirLotes(await carregarLotes(e)).precoMin))
      ).filter((p): p is number => typeof p === "number");
      return {
        cidade: c,
        empreendimentos: emps.length,
        aPartirDe: precos.length ? formatPreco(Math.min(...precos)) : undefined,
      };
    }),
  );

  return (
    <section className="bg-white">
      <div className="container-content py-16">
        <span className="eyebrow">Onde atuamos</span>
        <h2 className="section-title mt-3">Escolha a cidade</h2>
        {/* text-pretty avoids widows where supported; the no-break spaces keep
            "dia a dia" together on browsers without it. */}
        <p className="mt-3 max-w-2xl text-pretty text-muted">
          {"Cada cidade tem uma página com os loteamentos atendidos pela Avanz, os lotes disponíveis e o que a região oferece, do acesso a Belo Horizonte aos serviços do dia a dia."}
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {itens.map(({ cidade, empreendimentos, aPartirDe }) => (
            <Link
              key={cidade.slug}
              href={cidadePath(cidade)}
              className="group flex flex-col overflow-hidden rounded-card border border-line bg-offwhite transition hover:border-orange/40 hover:shadow-card"
            >
              {cidade.capa && (
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={cidade.capa}
                    alt={`Vista de ${cidade.nome}`}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="flex items-center justify-between gap-4 p-5">
                <div>
                  <h3 className="font-display text-lg font-semibold text-navy">
                    Lotes em {cidade.nome}
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    {[
                      `${empreendimentos} ${empreendimentos === 1 ? "empreendimento" : "empreendimentos"}`,
                      aPartirDe && `a partir de ${aPartirDe}`,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>
                <Icon name="arrow-right" size={18} className="shrink-0 text-orange-deep" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
