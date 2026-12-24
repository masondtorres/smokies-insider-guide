import { PublishedLodgingListing } from "@/components/published-lodging-listing";
import Link from "next/link";
import Image from "next/image";
import { FamilyOutingVideo } from "@/components/family-outing-video";
import { PrintButton } from "@/components/print-button";
import { GatlinburgParkingChoice } from "@/components/gatlinburg-parking-choice";
import { GatlinburgLocalStops } from "@/components/gatlinburg-local-stops";
import { GatlinburgStarter, gatlinburgStarterTitle } from "@/components/gatlinburg-starter";
import { nationalParkLinks, trailheads } from "@/data/field-guide";
import { fieldGuideCopy } from "@/data/localized-field-guide";
import { localCallHref, localCalls, type LocalTown, type LocalWeather } from "@/data/local-calls";
import { visitorOutings } from "@/data/visitor-outings";
import { homeForLanguage, visitorLanguages, type VisitorLanguage } from "@/lib/visitor-language";
import styles from "@/app/field-guide/field-guide.module.css";

const spiritsTrail = {
  en: ["Distilleries and wineries", "See the map and walking routes on Coal Bucket Whiskey."],
  es: ["Destilerías y bodegas", "Consulta el mapa y las rutas a pie en Coal Bucket Whiskey."],
  de: ["Brennereien und Weingüter", "Karte und Spaziergänge findest du auf Coal Bucket Whiskey."],
  "pt-br": ["Destilarias e vinícolas", "Veja o mapa e os roteiros a pé no Coal Bucket Whiskey."],
  fr: ["Distilleries et domaines viticoles", "Retrouvez la carte et les circuits à pied sur Coal Bucket Whiskey."],
} as const;

const handyPaths = ["/today", "/parking-timing-cheat-sheet", "/deals"] as const;

function OfficialLinks({ links, labels }: { links: ReadonlyArray<{label: string; href: string}>; labels: readonly string[] }) {
  return <ul role="list" className={styles.sources}>
    {links.map(({ label, href }, index) => <li key={href}><a href={href}>{labels[index] ?? label}</a></li>)}
  </ul>;
}

export function FieldGuide({ locale = "en" }: { locale?: VisitorLanguage }) {
  const t = fieldGuideCopy[locale];
  const home = homeForLanguage(locale);
  const stopName = (town: LocalTown, weather: LocalWeather) => locale === "en" ? localCalls[town][weather].do.title : visitorOutings[locale][town][weather][4];
  return <main className={styles.page} lang={visitorLanguages.find(({ id }) => id === locale)?.tag ?? "en"}>
    <header className={styles.hero}>
      <div className={styles.heroCopy}>
        <p className={styles.eyebrow}>{t.hero[0]}</p>
        <h1>{t.hero[1]}</h1>
        <p>{t.hero[2]}</p>
        <nav aria-label={t.nav} className={styles.jumps}>
          {(locale === "en" || locale === "es") && <a href="#free-resources">{locale === "en" ? "Free resources" : "Recursos gratis"}</a>}
          {trailheads.map((town) => <a key={town.id} href={`#${town.id}`}>{town.name}</a>)}
          {(locale === "en" || locale === "es") && <a href="#gatlinburg-craft-loop">{locale === "en" ? "Crafts & city parks" : "Artesanías y parques"}</a>}
          <a href="#national-park">{t.parkJump}</a>
        </nav>
      </div>
      <figure className={styles.photo}>
        <Image src="/images/photos/cades-cove-gregg-cable-house.webp" alt={t.photo[0]} fill sizes="(max-width: 700px) 100vw, 46vw" preload />
        <figcaption>Gregg-Cable House, Cades Cove · <Link href="/photo-credits">{t.photo[1]}</Link></figcaption>
      </figure>
    </header>
    {t.english && <p className={styles.languageNote}>{t.english}</p>}
    {(locale === "en" || locale === "es") && <section id="free-resources" className={styles.freeResources} aria-labelledby="free-resources-title">
      <h2 id="free-resources-title">{locale === "en" ? "Free Resources" : "Recursos gratis"}</h2>
      <h3>{locale === "en" ? "Family picture hunt" : "Búsqueda de fotos familiar"}</h3>
      <p>{locale === "en" ? "Choose a language and print one letter-size page: eight little things to notice together, with room to sketch. No signup, purchase or prize." : "Elige un idioma e imprime una página tamaño carta: ocho detalles para descubrir juntos, con espacio para dibujar. Sin registro, compras ni premios."}</p>
      <div className={styles.freeDownloadLinks}>
        {(locale === "en" ? ["en", "es"] : ["es", "en"]).map((language) => (
          <a key={language} href={`/resources/smoky-insider-family-picture-hunt-${language}.pdf`} download lang={language}>
            {language === "en" ? "English PDF · 1 page" : "PDF en español · 1 página"}
          </a>
        ))}
      </div>
      <h3>{locale === "en" ? "Three-day Smokies family plan" : "Plan familiar de tres días en los Smokies"}</h3>
      <p>{locale === "en" ? "Plan three days on one letter-size sheet. Fill it in on your device with a PDF reader, save a copy, or print and write by hand. Make your own choices, with space for weather backups." : "Organiza tres días en una sola hoja tamaño carta. Rellénala con un lector de PDF, guarda una copia o imprímela y escribe a mano. Elige tus propias paradas y anota alternativas por si llueve."}</p>
      <div className={styles.freeDownloadLinks}>
        {(locale === "en" ? ["en", "es"] : ["es", "en"]).map((language) => (
          <a key={language} href={`/resources/smoky-insider-three-day-family-plan-${language}.pdf`} download lang={language}>
            {language === "en" ? "English fillable PDF · 1 page" : "PDF rellenable en español · 1 página"}
          </a>
        ))}
      </div>
      <FamilyOutingVideo locale={locale} />
    </section>}
    <nav className={styles.handy} aria-label={t.quickLabel}>
      {handyPaths.map((href, index) => <Link key={href} href={href === "/today" && locale === "es" ? "/es/today" : href}><strong>{t.quick[index][0]} <span aria-hidden="true"> →</span></strong><span>{t.quick[index][1]}</span></Link>)}
      <a href={`https://coalbucketwhiskey.com${locale === "en" ? "" : `/${locale}`}/trails`}>
        <strong>{spiritsTrail[locale][0]} <span aria-hidden="true"> →</span></strong>
        <span>{spiritsTrail[locale][1]}</span>
      </a>
    </nav>
    <section className={styles.compare} aria-labelledby="compare-title">
      <h2 id="compare-title">{t.comparison[0]}</h2>
      <p>{t.comparison[1]}</p>
      <ul className={styles.compareList} role="list">
        {trailheads.map(({ id, name }) => <li key={id}>
          <h3><a href={`#${id}`}>{name}</a></h3>
          <Link href={localCallHref(id, "outside", home)}><span>{t.outside}</span>{stopName(id, "outside")}</Link>
          <Link href={localCallHref(id, "rain", home)}><span>{t.rain}</span>{stopName(id, "rain")}</Link>
        </li>)}
      </ul>
    </section>
    <section aria-labelledby="towns-title">
      <div className={styles.sectionTitle}><div><p className={styles.eyebrow}>{t.townsHead[0]}</p><h2 id="towns-title">{t.townsHead[1]}</h2></div><PrintButton label={t.print} /></div>
      <div className={styles.towns}>
        {trailheads.map((town, index) => {
          const [heading, tip, first, ...labels] = t.towns[index];
          return <article id={town.id} className={styles.town} key={town.id} aria-labelledby={`town-${town.id}`}>
            <p className={styles.eyebrow}>0{index + 1} / {town.name}</p>
            <h3 id={`town-${town.id}`}>{heading}</h3>
            <p>{tip}</p>
            <p className={styles.start}><strong>{t.firstMove}:</strong> {first}</p>
            <div className={styles.townActions}>
              <Link href={localCallHref(town.id, "outside", home)}>{t.outside}</Link>
              <Link href={localCallHref(town.id, "rain", home)}>{t.rain}</Link>
              <Link href={`/${town.id}`}>{t.townGuide}</Link>
              {town.id === "gatlinburg" && <a href="#gatlinburg-starter">{gatlinburgStarterTitle(locale)}</a>}
              {town.id === "gatlinburg" && (locale === "en" || locale === "es") && <Link href={locale === "es" ? "#gatlinburg-parking-choice" : "/parking-traffic#gatlinburg-parking-choice"}>{locale === "es" ? "Elige dónde estacionar" : "Choose a parking garage"}</Link>}
            </div>
            <div className={styles.sourceBox}><p className={styles.eyebrow}>{t.official}</p><OfficialLinks links={town.links} labels={labels} /></div>
          </article>;
        })}
      </div>
    </section>
    {locale === "es" && <PublishedLodgingListing locale="es" />}

    {locale === "es" && <GatlinburgParkingChoice locale="es" />}
    <GatlinburgStarter locale={locale} />
    {(locale === "en" || locale === "es") && <GatlinburgLocalStops locale={locale} />}
    <section id="national-park" className={styles.park} aria-labelledby="park-title">
      <p className={styles.eyebrow}>{t.park[0]}</p>
      <h2 id="park-title">{t.park[1]}</h2>
      <p>{t.park[2]}</p>
      <OfficialLinks links={nationalParkLinks} labels={t.park.slice(3)} />
    </section>
    <p className={styles.note}>{t.note}</p>
  </main>;
}
