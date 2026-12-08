import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

/** Back link for dark heroes: compact, one line, truncates a long label. */
export function VoltarHero({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="mb-6 inline-flex max-w-full items-center gap-2 whitespace-nowrap rounded-pill border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition hover:border-white/40 hover:bg-white/15"
    >
      <span aria-hidden className="shrink-0 rotate-180">
        <Icon name="arrow-right" size={14} />
      </span>
      <span className="min-w-0 truncate">{label}</span>
    </Link>
  );
}
