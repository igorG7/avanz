import { blogPublicado } from "@/lib/content/blog";
import { HeaderBar, type NavItem } from "./HeaderBar";

// Server wrapper so the article data stays out of the client bundle.
export function Header() {
  const nav: NavItem[] = [
    { href: "/imoveis", label: "Imóveis" },
    ...(blogPublicado ? [{ href: "/blog", label: "Blog" }] : []),
    { href: "/#sobre", label: "Sobre" },
    { href: "/#contato", label: "Contato" },
    { href: "/#faq", label: "FAQ" },
  ];
  return <HeaderBar nav={nav} />;
}
