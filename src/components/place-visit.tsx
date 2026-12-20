import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/guide";
import { SaveButton } from "@/components/save-button";
import { visitLabels, visitReviewedOn, visitSources } from "@/data/place-visits";
import { placeVisitAlternates, placeVisitPath, placeVisitSlugs, fieldGuideForLanguage, visitorLanguages, type VisitorLanguage, type PlaceVisitSlug } from "@/lib/visitor-language";
import { siteName, siteUrl } from "@/lib/seoSchema";
import styles from "./place-visit.module.css";

const socialLocales: Record<VisitorLanguage,string> = { en: "en_US", es: "es_US", de: "de_DE", "pt-br": "pt_BR", fr: "fr_FR" };

type VisitProps = { locale: VisitorLanguage; slug: PlaceVisitSlug };

export function placeVisitMetadata({ locale, slug }: VisitProps): Metadata {
  const [title, description] = visitSources[slug].copy[locale];
  const canonical = placeVisitPath(locale, slug);
  return {
    title, description,
    alternates: { canonical, languages: placeVisitAlternates(slug) },
    openGraph: { type: "website", siteName, title, description, url: canonical, locale: socialLocales[locale] },
    twitter: { card: "summary", title, description },
  };
}

export function PlaceVisit({ locale, slug }: VisitProps) {
  const venue = visitSources[slug];
  const [title, description, answer, primary, secondary, firstQuestion, firstAnswer, secondQuestion, secondAnswer] = venue.copy[locale];
  const [kicker, directions, city, parkingTitle, parkingBody, checked, independent, guide, next] = visitLabels[locale];
  const tag = visitorLanguages.find(({ id }) => id === locale)?.tag ?? "en";
  const date = new Intl.DateTimeFormat(tag, { dateStyle: "long", timeZone: "UTC" }).format(new Date(visitReviewedOn));
  const address = venue.street + ", Gatlinburg, TN 37738";
  const url = siteUrl + placeVisitPath(locale, slug);
  const directionsUrl = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(venue.name + ", " + address);
  const other = placeVisitSlugs[slug === "anakeesta" ? 0 : 1];
  const cityUrl = "https://www.gatlinburgtn.gov/";
  return (
    <main lang={tag} className={styles.page}>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "WebPage", "@id": url + "#webpage",
        name: title, description, url, inLanguage: tag, dateModified: visitReviewedOn,
        isPartOf: { "@type": "WebSite", "@id": siteUrl + "/#website", name: siteName, url: siteUrl },
        about: { "@type": venue.type, name: venue.name, url: venue.extraSource ?? venue.primary,
          address: { "@type": "PostalAddress",streetAddress: venue.street,addressLocality: "Gatlinburg",addressRegion: "TN",postalCode: "37738",addressCountry: "US" },
        },
        citation: [venue.primary, venue.secondary, ...(venue.extraSource ? [venue.extraSource] : []), cityUrl],
      }} />
      <header className={styles.hero}>
        <p className={styles.kicker}>{kicker}</p>
        <h1>{title}</h1>
        <p className={styles.answer}>{answer}</p>
        <p className={styles.address}>{address}</p>
        <div className={styles.actions}>
          <a className={styles.primary} href={venue.primary}>{primary}</a>
          <a href={directionsUrl}>{directions}</a>
          <a href={venue.secondary}>{secondary}</a>
        </div>
        {locale === "en" && <div className={styles.save}><SaveButton id={`place:${slug}`} /></div>}
      </header>
      <section className={styles.grid}>
        <div><h2>{firstQuestion}</h2><p>{firstAnswer}</p></div>
        <div><h2>{parkingTitle}</h2><p>{parkingBody}</p><a href={cityUrl}>{city}</a></div>
        <div><h2>{secondQuestion}</h2><p>{secondAnswer}</p></div>
      </section>
      <nav aria-label={next} className={styles.next}>
        <Link href={placeVisitPath(locale, other)}>{visitSources[other].copy[locale][0]}</Link>
        <Link href={fieldGuideForLanguage(locale) + "#gatlinburg"}>{guide}</Link>
      </nav>
      <footer className={styles.source}>
        <p>{checked}: <time dateTime={visitReviewedOn}>{date}</time>. {independent}</p>
        {venue.extraSource && <a href={venue.extraSource}>{venue.name}</a>}
      </footer>
    </main>
  );
}
