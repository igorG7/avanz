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
      // On phones the two tabs share the row (one column each) instead of wrapping,
      // which broke the pill shape; from sm up they sit inline as a pill.
      className="grid w-full grid-cols-2 gap-1 rounded-card border border-line bg-white p-1 shadow-card sm:inline-flex sm:w-auto sm:rounded-pill"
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
            className={`flex flex-col items-center rounded-[10px] px-3 py-2.5 text-center text-sm font-semibold transition sm:block sm:rounded-pill sm:px-5 sm:text-left ${
              active
                ? "bg-navy text-white"
                : "text-muted hover:bg-offwhite hover:text-navy"
            }`}
          >
            {tab.label}
            <span
              className={`text-[11px] font-medium sm:ml-2 ${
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
