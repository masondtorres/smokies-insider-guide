import type { Metadata } from "next";
import { siteName, siteUrl } from "./seoSchema";
import { fieldGuideAlternates, fieldGuideForLanguage, homeAlternates, homeForLanguage, visitorLanguages, type VisitorLanguage } from "./visitor-language";

export type VisitorPage = "home" | "field-guide";
type VisitorPageCopy = {
  locale: VisitorLanguage; page: VisitorPage; title: string; description: string;
};
const openGraphLocales: Record<VisitorLanguage, string> = { en: "en_US", es: "es_US", de: "de_DE", "pt-br": "pt_BR", fr: "fr_FR" };

export const visitorPagePath = (locale: VisitorLanguage, page: VisitorPage) =>
  page === "home" ? homeForLanguage(locale) : fieldGuideForLanguage(locale);

export function visitorMetadata({ locale, page, title, description }: VisitorPageCopy): Metadata {
  const canonical = visitorPagePath(locale, page);
  const image = page === "field-guide" ? "/images/photos/cades-cove-gregg-cable-house.jpg" : "/images/photos/kuwohi-east-view.jpg";
  return {
    title, description,
    alternates: { canonical, languages: page === "home" ? homeAlternates : fieldGuideAlternates },
    openGraph: {
      type: "website", siteName, title, description, url: canonical, locale: openGraphLocales[locale],
      alternateLocale: Object.entries(openGraphLocales).filter(([id]) => id !== locale).map(([, tag]) => tag),
      images: [{ url: image }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export function visitorPageSchema({ locale, page, title, description }: VisitorPageCopy) {
  const url = new URL(visitorPagePath(locale, page), siteUrl).href;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    name: title,
    description,
    url,
    inLanguage: visitorLanguages.find(({ id }) => id === locale)?.tag ?? "en",
    isPartOf: { "@type": "WebSite", "@id": `${siteUrl}/#website`, name: siteName, url: siteUrl },
  };
}

export function visitorSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: siteName,
    url: siteUrl,
    inLanguage: visitorLanguages.map(({ tag }) => tag),
  };
}
