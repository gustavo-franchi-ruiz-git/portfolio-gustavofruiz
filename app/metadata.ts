import type { Metadata } from "next";
import { content, site, type Locale } from "./data";

const languages = { "pt-BR": "/", en: "/en" };

export function pageMetadata(locale: Locale): Metadata {
  const t = content[locale];
  const otherPages = Object.values(content).filter((page) => page !== t);

  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: {
      canonical: t.path,
      languages,
    },
    openGraph: {
      type: "website",
      url: t.path,
      siteName: site.name,
      title: t.meta.title,
      description: t.meta.description,
      locale: t.meta.ogLocale,
      alternateLocale: otherPages.map((page) => page.meta.ogLocale),
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.title,
      description: t.meta.description,
    },
  };
}
