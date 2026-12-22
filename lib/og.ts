import { existsSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { SITE_NAME } from "./site";

type OgImage = { url: string; width?: number; height?: number; alt?: string };

/** Logo on navy, for pages without a photo of their own (scripts/og-images.mjs). */
const OG_PADRAO: OgImage = {
  url: "/og/avanz.png",
  width: 1200,
  height: 630,
  alt: SITE_NAME,
};

/**
 * A page's `openGraph` replaces the layout's whole object, so every page
 * builds it here to keep the site name, locale and the fallback image.
 */
export function openGraph(imagem?: OgImage): NonNullable<Metadata["openGraph"]> {
  return {
    type: "website",
    siteName: SITE_NAME,
    locale: "pt_BR",
    images: [imagem ?? OG_PADRAO],
  };
}

/**
 * Preview image generated from a cover photo by `npm run og` (<cover>.og.jpg).
 * Falls back to the default image when the script was not run for a new cover.
 */
export function ogDaCapa(capa: string | undefined, alt: string): OgImage | undefined {
  if (!capa) return undefined;
  const url = capa.replace(/\.\w+$/, ".og.jpg");
  if (!existsSync(path.join(process.cwd(), "public", url))) return undefined;
  return { url, width: 1200, height: 630, alt };
}
