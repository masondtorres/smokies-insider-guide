import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { JsonLd } from "@/components/guide";
import { SaveButton } from "@/components/save-button";
import { anakeestaHolidayHours, holidayHoursActive, holidayHoursFaq, holidayHoursReviewedOn, holidayHoursSource, visitLabels, visitReviewedOn, visitSources } from "@/data/place-visits";
import { placeVisitAlternates, placeVisitPath, placeVisitSlugs, fieldGuideForLanguage, visitorLanguages, type VisitorLanguage, type PlaceVisitSlug } from "@/lib/visitor-language";
import { siteName, siteUrl } from "@/lib/seoSchema";
import styles from "./place-visit.module.css";

const socialLocales: Record<VisitorLanguage,string> = { en: "en_US", es: "es_US", de: "de_DE", "pt-br": "pt_BR", fr: "fr_FR" };

const photos = {
  "pancake-pantry-gatlinburg": {
    src: "/images/photos/gatlinburg-bypass.webp",
    source: "https://commons.wikimedia.org/wiki/File:Gatlinburg,_Tennessee_IMG_6789.jpg",
    author: "Macdon", license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    caption: { en: "Gatlinburg from the Bypass", es: "Gatlinburg desde la carretera de circunvalación", de: "Gatlinburg von der Umgehungsstraße", "pt-br": "Gatlinburg vista da via de contorno", fr: "Gatlinburg depuis la route de contournement" },
  },
  anakeesta: {
    src: "/images/photos/anakeesta-parkway.webp",
    source: "https://commons.wikimedia.org/wiki/File:Anakeesta_-_October_2023_-_Sarah_Stierch.jpg",
    author: "Sarah Stierch", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    caption: { en: "Anakeesta on the Gatlinburg Parkway", es: "Anakeesta en Parkway, Gatlinburg", de: "Anakeesta am Parkway in Gatlinburg", "pt-br": "Anakeesta na Parkway, em Gatlinburg", fr: "Anakeesta sur la Parkway, à Gatlinburg" },
  },
};

const headlines = {
  "pancake-pantry-gatlinburg": {
    "en": "Pancake Pantry, Gatlinburg",
    "es": "Pancake Pantry en Gatlinburg",
    "de": "Pancake Pantry in Gatlinburg",
    "pt-br": "Pancake Pantry em Gatlinburg",
    "fr": "Pancake Pantry à Gatlinburg"
  },
  "anakeesta": {
    "en": "Anakeesta hours and parking",
    "es": "Anakeesta: horario y estacionamiento",
    "de": "Anakeesta: Öffnungszeiten und Parken",
    "pt-br": "Anakeesta: horário e estacionamento",
    "fr": "Anakeesta : horaires et parking"
  }
};

type VisitProps = { locale: VisitorLanguage; slug: PlaceVisitSlug };

export function placeVisitMetadata({ locale, slug }: VisitProps): Metadata {
  const [title, description] = visitSources[slug].copy[locale];
  const canonical = placeVisitPath(locale, slug);
  const image = photos[slug];
  return {
    title, description,
    alternates: { canonical, languages: placeVisitAlternates(slug) },
    openGraph: { type: "website", siteName, title, description, url: canonical, locale: socialLocales[locale], images: [{ url: image.src, alt: image.caption[locale] }] },
    twitter: { card: "summary_large_image", title, description, images: [image.src] },
  };
}

export function PlaceVisit({ locale, slug }: VisitProps) {
  const venue = visitSources[slug];
  const photo = photos[slug];
  const photoTreatment = { en: "cropped", es: "recortada", de: "Bildausschnitt", "pt-br": "recortada", fr: "recadrée" }[locale];
  const [title, description, answer, primary, secondary, firstQuestion, firstAnswer, secondQuestion, secondAnswer] = venue.copy[locale];
  const [kicker, directions, city, parkingTitle, parkingBody, checked, independent, guide, next] = visitLabels[locale];
  const tag = visitorLanguages.find(({ id }) => id === locale)?.tag ?? "en";
  const holiday = slug === "anakeesta" && holidayHoursActive() ? anakeestaHolidayHours[locale] : null;
  const reviewedOn = holiday ? holidayHoursReviewedOn : visitReviewedOn;
  const date = new Intl.DateTimeFormat(tag, { dateStyle: "long", timeZone: "UTC" }).format(new Date(reviewedOn));
  const address = venue.street + ", Gatlinburg, TN 37738";
  const url = siteUrl + placeVisitPath(locale, slug);
  const directionsUrl = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(venue.name + ", " + address);
  const other = placeVisitSlugs[slug === "anakeesta" ? 0 : 1];
  const cityUrl = "https://www.gatlinburgtn.gov/";
  return (
    <main lang={tag} className={styles.page}>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "WebPage", "@id": url + "#webpage",
        name: title, description, url, inLanguage: tag, dateModified: reviewedOn,
        isPartOf: { "@type": "WebSite", "@id": siteUrl + "/#website", name: siteName, url: siteUrl },
        about: { "@type": venue.type, name: venue.name, url: venue.extraSource ?? venue.primary,
          address: { "@type": "PostalAddress",streetAddress: venue.street,addressLocality: "Gatlinburg",addressRegion: "TN",postalCode: "37738",addressCountry: "US" },
        },
        citation: [venue.primary, venue.secondary, ...(venue.extraSource ? [venue.extraSource] : []), ...(holiday ? [holidayHoursSource, holidayHoursFaq] : []), cityUrl],
      }} />
      <header className={styles.hero}>
        <div className={styles.intro}>
        <p className={styles.kicker}>{kicker}</p>
        <h1>{headlines[slug][locale]}</h1>
        <p className={styles.answer}>{answer}</p>
        {holiday && (
          <section className={styles.holiday} aria-labelledby="holiday-hours">
            <h2 id="holiday-hours">{holiday.heading}</h2>
            <dl>
              {holiday.rows.map(([day, hours]) => (
                <div key={day}><dt>{day}</dt><dd>{hours}</dd></div>
              ))}
            </dl>
            <p>{holiday.note}</p>
            <div className={styles.holidaySources}>
              <a href={holidayHoursSource}>{holiday.calendar}</a>
              <a href={holidayHoursFaq}>{holiday.faq}</a>
            </div>
          </section>
        )}
        <p className={styles.address}>{address}</p>
        <div className={styles.actions}>
          <a className={styles.primary} href={venue.primary}>{primary}</a>
          <a href={directionsUrl}>{directions}</a>
          <a href={venue.secondary}>{secondary}</a>
        </div>
        {locale === "en" && <div className={styles.save}><SaveButton id={`place:${slug}`} /></div>}
        </div>
        <figure className={styles.photo}>
          <div className={styles.frame}>
            <Image src={photo.src} fill sizes="(max-width: 720px) 92vw, 42vw" alt={photo.caption[locale]} />
          </div>
          <figcaption>{photo.caption[locale]} · <a href={photo.source}>{photo.author}</a> · <a href={photo.licenseUrl}>{photo.license}</a> · {photoTreatment}</figcaption>
        </figure>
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
        <p>{checked}: <time dateTime={reviewedOn}>{date}</time>. {independent}</p>
        {venue.extraSource && <a href={venue.extraSource}>{venue.name}</a>}
      </footer>
    </main>
  );
}
