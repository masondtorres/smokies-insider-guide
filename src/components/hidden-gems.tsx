import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { blogAlternates, blogPath, blogReviewedOn, type BlogLocale, type BlogPage } from "@/lib/blog-routes";
import styles from "./hidden-gems.module.css";

const photo = "/images/photos/metcalf-bottoms-winter.webp";
const placeSource = "https://www.nps.gov/places/metcalf-bottoms-picnic-area.htm";
const conditionsSource = "https://www.nps.gov/grsm/planyourvisit/conditions.htm";
const parkingSource = "https://www.nps.gov/grsm/planyourvisit/fees.htm";

const copy = {
  en: {
    indexTitle: "Smoky Insider Blog: Hidden Gems",
    indexDescription: "Discover overlooked places in the Smokies with practical, independently researched visitor tips, real photographs, and official sources.",
    indexHeading: "Hidden Gems of the Smokies",
    indexIntro: "Sometimes the best part of a Smokies trip is a small stop you didn't know about. Find places worth a closer look, with useful details before you go.",
    series: "Smoky Insider Blog · Hidden Gems",
    articleTitle: "Metcalf Bottoms: A winter picnic beside the Little River",
    articleDescription: "Plan a winter picnic at Metcalf Bottoms between Gatlinburg and Townsend. Find the seasonal access details, parking-tag rule, bridge limits, and official conditions to check.",
    articleIntro: "Metcalf Bottoms sits beside the Little River at 1,680 feet, between Gatlinburg and Townsend. An outdoor lunch here can be a welcome break from a winter drive.",
    articleTeaser: "Only part of this riverside picnic area stays open through winter. See where to stop, what closes, and what to know about parking before you go.",
    reviewed: "Official sources checked",
    read: "Read the Metcalf Bottoms guide",
    language: "Leer en español",
    all: "All Hidden Gems",
    photoAlt: "Picnic table and charcoal grill on gravel beside the Little River, surrounded by winter woods.",
    photoCaption: "Metcalf Bottoms picnic area in winter. NPS photo, resized for web; not a live conditions image.",
    planTitle: "Make a simple afternoon of it",
    planBody: "Bring a packed lunch and look for an open, established picnic table. The provided grills are for charcoal only; wood fires are not allowed. If the winter loop fills up or roads are in poor condition, make your lunch stop somewhere else.",
    checkTitle: "Three things to check before you go",
    checks: [
      { title: "Seasonal access", text: "Part of the south picnic loop normally opens year-round during daylight. The north loop, pavilion and some of the south loop close from late October until mid-April. Check road and facility alerts for closures.", source: placeSource, label: "NPS seasonal picnic-area details" },
      { title: "Parking and your vehicle", text: "The park generally requires a parking tag for stays longer than 15 minutes, with listed exemptions and waiver days. NPS lists a tag machine at Metcalf Bottoms, but a tag does not reserve a spot. The Metcalf bridge has a 10-ton weight limit; buses, motorhomes and trailers are not permitted on the bridge.", source: parkingSource, label: "NPS parking rules and exemptions", extraSource: placeSource, extraLabel: "NPS bridge restrictions" },
      { title: "Leave the picnic site as you found it", text: "Dumpsters are removed from late October through late March. Take every food scrap and piece of trash out with you. Keep pets leashed and supervised, and never approach a bear.", source: placeSource, label: "NPS picnic area rules" },
    ],
    useful: "Official visitor information",
    sourceLabel: "Metcalf Bottoms picnic area",
    conditions: "Park alerts and conditions",
    parking: "Parking tags and exceptions",
    today: "Smoky Insider conditions guide",
    selfCheck: "This is an independent editorial guide, not an official National Park Service publication or a live report. The photograph is an earlier NPS image, not proof that a picnic site is available today. No paid promotion.",
  },
  es: {
    indexTitle: "Blog de Smoky Insider: Rincones por descubrir",
    indexDescription: "Descubre lugares poco conocidos de los Smokies con consejos útiles, fotografías reales y fuentes oficiales verificadas.",
    indexHeading: "Rincones por descubrir en los Smokies",
    indexIntro: "A veces, lo mejor de un viaje a los Smokies es una pequeña parada que no conocías. Encuentra lugares que merecen una visita y consejos útiles antes de salir.",
    series: "Blog de Smoky Insider · Rincones por descubrir",
    articleTitle: "Metcalf Bottoms: Un pícnic de invierno junto al río Little River",
    articleDescription: "Planea un pícnic invernal en Metcalf Bottoms, entre Gatlinburg y Townsend. Consulta el acceso de temporada, el estacionamiento, las restricciones del puente y las condiciones del parque.",
    articleIntro: "Metcalf Bottoms está junto al río Little River, a 512 metros de altitud, entre Gatlinburg y Townsend. Un almuerzo al aire libre aquí puede ser una pausa agradable durante un paseo en coche por las montañas en invierno.",
    articleTeaser: "Solo una parte de esta zona de pícnic junto al río permanece abierta en invierno. Consulta dónde parar, qué zonas cierran y qué debes saber sobre el estacionamiento.",
    reviewed: "Fuentes oficiales consultadas",
    read: "Lee la guía de Metcalf Bottoms",
    language: "Read in English",
    all: "Todos los rincones por descubrir",
    photoAlt: "Mesa de pícnic y parrilla sobre grava junto al río Little River, rodeadas de árboles en invierno.",
    photoCaption: "Área de pícnic de Metcalf Bottoms en invierno. Foto del NPS, redimensionada para la web; no muestra las condiciones actuales.",
    planTitle: "Planea una tarde sencilla",
    planBody: "Lleva un almuerzo preparado y busca una mesa de pícnic disponible en la zona habilitada. Las parrillas son solo para carbón vegetal; no se permiten fuegos de leña. Si la zona de invierno está llena o las carreteras están en malas condiciones, para a comer en otro lugar.",
    checkTitle: "Tres cosas que debes comprobar antes de salir",
    checks: [
      { title: "Acceso de temporada", text: "Parte del circuito sur de pícnic suele abrir todo el año durante las horas de luz. El circuito norte, el pabellón y parte del circuito sur cierran desde finales de octubre hasta mediados de abril. Comprueba las alertas de carreteras y servicios.", source: placeSource, label: "Acceso de temporada al área de pícnic del NPS (inglés)" },
      { title: "Estacionamiento y vehículo", text: "Por regla general, el parque exige un permiso de estacionamiento si dejas el vehículo más de 15 minutos, salvo las excepciones y días de exención indicados. El NPS indica que hay una máquina de permisos de estacionamiento en Metcalf Bottoms, pero el permiso no garantiza un lugar. El puente de Metcalf tiene un límite de peso de 10 toneladas estadounidenses; no se permiten autobuses, autocaravanas ni remolques en el puente.", source: parkingSource, label: "Normas y excepciones de estacionamiento del NPS (inglés)", extraSource: placeSource, extraLabel: "Restricciones del puente según el NPS (inglés)" },
      { title: "Deja el área tal como la encontraste", text: "Los contenedores de basura se retiran desde finales de octubre hasta finales de marzo. Llévate toda la basura y los restos de comida. Mantén a las mascotas con correa y bajo supervisión, y nunca te acerques a un oso.", source: placeSource, label: "Normas del área de pícnic del NPS (inglés)" },
    ],
    useful: "Información oficial para visitantes",
    sourceLabel: "Área de pícnic de Metcalf Bottoms (inglés)",
    conditions: "Alertas y condiciones del parque (inglés)",
    parking: "Permisos y excepciones de estacionamiento (inglés)",
    today: "Guía de condiciones de Smoky Insider",
    selfCheck: "Esta es una guía editorial independiente, no una publicación oficial del Servicio de Parques Nacionales ni un informe en tiempo real. La fotografía del NPS es anterior y no garantiza que haya mesas disponibles hoy. Sin promoción pagada.",
  },
} as const;

export function blogMetadata(locale: BlogLocale, page: BlogPage): Metadata {
  const t = copy[locale];
  const title = page === "index" ? t.indexTitle : t.articleTitle;
  const description = page === "index" ? t.indexDescription : t.articleDescription;
  const url = blogPath(locale, page);
  return {
    title,
    description,
    alternates: { canonical: url, languages: blogAlternates(page) },
    openGraph: {
      type: page === "index" ? "website" : "article", siteName: "Smoky Insider",
      title, description, url, locale: locale === "es" ? "es_US" : "en_US",
      alternateLocale: [locale === "es" ? "en_US" : "es_US"],
      images: [{ url: photo, width: 1200, height: 674, alt: t.photoAlt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [photo] },
  };
}

function LanguageLink({ locale, page }: { locale: BlogLocale; page: BlogPage }) {
  const opposite = locale === "en" ? "es" : "en";
  return <Link className={styles.inlineLink} href={blogPath(opposite, page)} hrefLang={opposite} lang={opposite}>{copy[locale].language}</Link>;
}

function Photo({ locale }: { locale: BlogLocale }) {
  const t = copy[locale];
  return (
    <figure className={styles.photo}>
      <Image className={styles.photoImage} src={photo} alt={t.photoAlt} width={1200} height={674}
        sizes="(max-width: 640px) 92vw, (max-width: 960px) 48vw, 600px" />
      <figcaption>{t.photoCaption} <a href={placeSource} lang={locale === "en" ? "en" : "es"}>{locale === "en" ? "Photo source" : "Fuente de la foto (inglés)"}</a>.</figcaption>
    </figure>
  );
}

function ReviewDate({ locale }: { locale: BlogLocale }) {
  return <p className={styles.date}>{copy[locale].reviewed}: <time dateTime={blogReviewedOn}>{locale === "en" ? "December 26, 2026" : "26 de diciembre de 2026"}</time></p>;
}

export function BlogIndex({ locale }: { locale: BlogLocale }) {
  const t = copy[locale];
  return (
    <main lang={locale} className={`si-width ${styles.page}`}>
      <header className={styles.intro}>
        <p className="si-kicker">{t.series}</p>
        <h1>{t.indexHeading}</h1>
        <p className={styles.lede}>{t.indexIntro}</p>
        <LanguageLink locale={locale} page="index" />
      </header>
      <article className={styles.feature}>
        <Photo locale={locale} />
        <div className={styles.featureText}>
          <ReviewDate locale={locale} />
          <h2><Link className={styles.headingLink} href={blogPath(locale, "metcalf-bottoms")}>{t.articleTitle}</Link></h2>
          <p>{t.articleTeaser}</p>
          <Link className={styles.action} href={blogPath(locale, "metcalf-bottoms")}>{t.read}</Link>
        </div>
      </article>
    </main>
  );
}

export function MetcalfBottomsArticle({ locale }: { locale: BlogLocale }) {
  const t = copy[locale];
  return (
    <main lang={locale} className={`si-width ${styles.page}`}>
      <nav className={styles.articleNav} aria-label={locale === "en" ? "Blog navigation" : "Navegación del blog"}>
        <Link className={styles.inlineLink} href={blogPath(locale, "index")}>{t.all}</Link>
        <LanguageLink locale={locale} page="metcalf-bottoms" />
      </nav>
      <article>
        <header className={styles.intro}>
          <p className="si-kicker">{t.series}</p>
          <h1>{t.articleTitle}</h1>
          <p className={styles.lede}>{t.articleIntro}</p>
          <ReviewDate locale={locale} />
        </header>
        <div className={styles.feature}>
          <Photo locale={locale} />
          <div className={styles.featureText}>
            <h2>{t.planTitle}</h2>
            <p>{t.planBody}</p>
            <a className={styles.inlineLink} href={placeSource}>{t.sourceLabel}</a>
          </div>
        </div>
        <section className={styles.body} aria-labelledby="hidden-gem-checks">
          <h2 id="hidden-gem-checks">{t.checkTitle}</h2>
          <ol className={styles.checks}>
            {t.checks.map((check) => (
              <li key={check.title}>
                <h3>{check.title}</h3>
                <p>{check.text}</p>
                <a className={styles.inlineLink} href={check.source}>{check.label}</a>
                {"extraSource" in check && <><br /><a className={styles.inlineLink} href={check.extraSource}>{check.extraLabel}</a></>}
              </li>
            ))}
          </ol>
        </section>
        <aside className={styles.body} aria-labelledby="hidden-gem-sources">
          <h2 id="hidden-gem-sources">{t.useful}</h2>
          <ul className={styles.sourceList}>
            <li><a className={styles.inlineLink} href={placeSource}>{t.sourceLabel}</a></li>
            <li><a className={styles.inlineLink} href={conditionsSource}>{t.conditions}</a></li>
            <li><a className={styles.inlineLink} href={parkingSource}>{t.parking}</a></li>
            <li><Link className={styles.inlineLink} href={locale === "es" ? "/es/today" : "/today"}>{t.today}</Link></li>
          </ul>
          <p className={styles.disclosure}>{t.selfCheck}</p>
        </aside>
      </article>
    </main>
  );
}
