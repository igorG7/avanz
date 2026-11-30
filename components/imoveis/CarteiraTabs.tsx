import Link from "next/link";
import type { Carteira } from "@/lib/imoveis/view";

const TABS: { value: Carteira; label: string; hint: string }[] = [
  {
    value: "propria",
    label: "Carteira própria",
    hint: "Imóveis Avanz",
  },
  {
    value: "parceiros",
    label: "Carteira parceiros",
    hint: "J.Lemara",
  },
];

// Trocar de carteira zera os filtros: as duas carteiras não compartilham
// vocabulário (tipo e área só existem na própria, loteamento é código na outra).
export function CarteiraTabs({ atual }: { atual: Carteira }) {
  return (
    <div
      role="tablist"
      aria-label="Carteira de imóveis"
      // Never wraps: wrapping pushed the second tab under the first and broke the
      // pill. On phones both tabs share the width and the hint is hidden.
      className="flex w-full gap-1 rounded-pill border border-line bg-white p-1 shadow-card sm:inline-flex sm:w-auto"
    >
      {TABS.map((tab) => {
        const active = tab.value === atual;
        return (
          <Link
            key={tab.value}
            role="tab"
            aria-selected={active}
            href={
              tab.value === "propria"
                ? "/imoveis"
                : `/imoveis?carteira=${tab.value}`
            }
            className={`flex-1 whitespace-nowrap rounded-pill px-3 py-2.5 text-center text-[0.875rem] font-semibold transition sm:flex-none sm:px-5 sm:text-left sm:text-sm ${
              active
                ? "bg-navy text-white"
                : "text-muted hover:bg-offwhite hover:text-navy"
            }`}
          >
            {tab.label}
            <span
              className={`ml-2 hidden text-[11px] font-medium sm:inline ${
                active ? "text-white/60" : "text-muted/60"
              }`}
            >
              {tab.hint}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
