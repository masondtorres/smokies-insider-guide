import { localCallHref, localTowns } from "@/data/local-calls";
import { SmokiesNetwork } from "./global-site-chrome";
import { LocalCall } from "./local-call";
import { SmokiesVideo } from "./smokies-video";
import { FamilyOutingVideo } from "./family-outing-video";
import { NewsletterForm } from "./newsletter-form";
import { getNewsletterConfig } from "@/lib/newsletter";
import Image from "next/image";
import Link from "next/link";
import styles from "./insider-home.module.css";
import { visitorHomes } from "@/data/visitor-home";
import { editorialPhotos } from "@/data/editorial-photos";
import { fieldGuideForLanguage, homeForLanguage, visitorLanguages, type TranslatedLanguage, type VisitorLanguage } from "@/lib/visitor-language";

const photos = "/images/photos/";
const townJumpLabel: Record<VisitorLanguage, string> = {
  en: "Start in a town",
  es: "Empieza en una localidad",
  de: "Wähle deinen Startort",
  "pt-br": "Comece por uma cidade",
  fr: "Choisissez votre point de départ",
};
const homeRouteCopy: Record<VisitorLanguage, [string, string]> = {
  en: ["One good stop, a place to park and a nearby bite. Switch to a rain plan when the sky turns.", "Field guide"],
  es: ["Una parada, dónde estacionar y algo rico cerca. Si llueve, cambia de plan.", "Guía de la zona"],
  de: ["Ein guter Stopp, ein Parkplatz und etwas zu essen. Bei Regen wechselst du den Plan.", "Reiseführer"],
  "pt-br": ["Uma boa parada, onde estacionar e onde comer pertinho. Se chover, troque de plano.", "Guia local"],
  fr: ["Une bonne halte, où se garer et où manger à deux pas. S’il pleut, changez de plan.", "Guide pratique"],
};
const quickLinks = [
  { label: "Things to do", type: "compass", href: "/do" },
  { label: "Where to eat", type: "eat", href: "/eat" },
  { label: "Scenic stops", type: "mountain", href: "/see" },
  { label: "Events", type: "calendar", href: "/events" },
  { label: "Deals & free stops", type: "tag", href: "/deals" },
  { label: "Maps & trolleys", type: "map", href: "/field-guide" },
] as const;

const towns = [
  { name: "Gatlinburg", line: "River air, a pancake line, and the park just up the road.", href: "/gatlinburg" },
  { name: "Pigeon Forge", line: "Big-ticket fun. Take a river break between the bright lights.", href: "/pigeon-forge" },
  { name: "Sevierville", line: "Dolly on the courthouse lawn and a downtown worth slowing down for.", href: "/sevierville" },
  { name: "Townsend", line: "Leave the strip behind. Stay by the Little River a while.", href: "/townsend" },
] as const;

const tools = [
  { label: "Get your bearings", body: "Maps, trolleys and the first place to park in four towns.", href: "/field-guide", photo: "cades-cove-gregg-cable-house.webp", note: "Cades Cove · NPS", tag: "The field guide" },
  { label: "Know before you go", body: "Check weather by elevation and official park alerts before you drive.", href: "/today", photo: "kuwohi-east-view.webp", note: "Kuwohi · Acroterion · CC BY-SA 4.0", tag: "Today" },
  { label: "Make it a good cheap day", body: "Free stops and real ways to save. Don’t buy a ticket just to fill the afternoon.", href: "/deals", photo: "ramsey-cascades.webp", note: "Ramsey Cascades · NPS", tag: "Deals & free stops" },
] as const;

function Icon({ name }: { name: string }) {
  const shapes: Record<string, React.ReactNode> = {
    map: <><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Zm6-3v15m6-12v15"/></>,
    compass: <><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/></>,
    eat: <><path d="M5 3v6a3 3 0 0 0 6 0V3M8 3v18m9-6h3V3c-3 2-4 6-4 9v3m4 0v6"/></>,
    mountain: <><path d="m2 19 6.5-11 3.2 5L15 5l7 14H2Zm11-9 2 2 2-2"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 11h18m-13 5h2m4 0h2"/></>,
    tag: <><path d="m3 12 9 9 9-9V3h-9l-9 9Z"/><circle cx="16" cy="8" r="1"/></>,
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{shapes[name]}</svg>;
}

export default function InsiderHome({ locale = "en" }: { locale?: VisitorLanguage }) {
  const t = locale === "en" ? null : visitorHomes[locale as TranslatedLanguage];
  const editorial = locale === "en" || locale === "es";
  const townPhotos = [editorialPhotos.gatlinburg, editorialPhotos.mill, editorialPhotos.courthouse, editorialPhotos.wye];
  const lang = visitorLanguages.find(({ id }) => id === locale)?.tag ?? "en";
  return (
    <main className={styles.home + (editorial ? " " + styles.editorialHome : "")} lang={lang}>
      <section className={styles.heroWrap} aria-labelledby="home-heading">
        <div className={styles.hero + (editorial ? " " + styles.destinationHero : "")}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>{editorial ? (locale === "es" ? "Grandes Montañas Humeantes · Tennessee" : "Great Smoky Mountains · East Tennessee") : t?.hero[0]}</p>
            <h1 id="home-heading">{editorial ? (locale === "es" ? <>Explora las <span>Grandes Montañas Humeantes.</span></> : <>Explore the <span>Great Smoky Mountains.</span></>) : t?.hero[1]}</h1>
            <p>{editorial ? (locale === "es" ? "Descubre Gatlinburg, Pigeon Forge, Sevierville y Townsend. Encuentra lugares para visitar, restaurantes y un plan que puedes usar hoy." : "From the mountain trails to the lights of Pigeon Forge, find things to do, places to eat and stay, and practical planning advice for your Smokies trip.") : homeRouteCopy[locale][0]}</p>
            <div className={styles.heroActions}>
              <a className={styles.primary} href="#local-picks">{editorial ? (locale === "es" ? "Planea tu próxima salida" : "Plan your next outing") : t?.action}</a>
              <Link className={styles.secondary} href={fieldGuideForLanguage(locale)}>{homeRouteCopy[locale][1]}</Link>
            </div>{editorial && <a className={styles.watchJump} href="#watch-smokies">{locale === "es" ? "▶ Mira los Smokies en video" : "▶ Watch the Smokies"}</a>}{t && <p className={styles.languageNote}>{t.english}</p>}
          </div>
          {editorial && <figure className={styles.destinationHeroPhoto}>
            <Image src={photos + editorialPhotos.gatlinburg.file + ".webp"} alt={locale === "es" ? "Vista de Gatlinburg y las montañas" : editorialPhotos.gatlinburg.caption} fill sizes="100vw" preload />
            <figcaption><Link href="/photo-credits">{editorialPhotos.gatlinburg.credit} · {editorialPhotos.gatlinburg.rights}</Link></figcaption>
          </figure>}
          {!editorial && <figure className={styles.heroPhoto}>
            <Image src={photos + "newfound-gap-road-hero.webp"} alt={t?.photoAlt ?? "Newfound Gap Road"} fill sizes="(max-width: 1260px) 96vw, 1184px" preload />
            <figcaption><span>{t?.photoCaption}</span><small><Link href="/photo-credits">{t?.photoCredit ?? "Photo"}: Andrew Heneen</Link></small></figcaption>
          </figure>}
        </div>
        <nav className={styles.townJump} aria-labelledby="home-town-jump">
          <p id="home-town-jump">{townJumpLabel[locale]}</p>
          <ul>{localTowns.map(({ id, name }) => (
            <li key={id}><a href={localCallHref(id, "outside", homeForLanguage(locale))}>
              <span>{name}</span><svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M8 2.5v10.5m-4-4 4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </a></li>
          ))}</ul>
        </nav>
      </section>

      <section className={styles.townSection} aria-labelledby="town-heading">
        <div className={styles.wrap}>
          <header className={styles.sectionHeader}><div><p className={styles.eyebrow}>{t?.towns[0] ?? "Explore by town"}</p><h2 id="town-heading">{t?.towns[1] ?? "Four towns. Four different days."}</h2><p>{t?.towns[2] ?? "Pick the town that fits your mood, not the one with the most pins on a map."}</p></div></header>
          <div className={styles.towns}>
            {towns.map(({name,line,href}, index) => <Link key={href} href={href}>{editorial ? <figure className={styles.destinationPhoto}><Image src={photos + townPhotos[index].file + ".webp"} alt={locale === "es" ? "" : townPhotos[index].caption} fill unoptimized sizes="(max-width: 700px) 90vw, 33vw" /><figcaption>{townPhotos[index].credit} · {townPhotos[index].rights}</figcaption></figure> : <Icon name="mountain"/>}<h3>{name}</h3><p>{t?.townLines[index] ?? line}</p></Link>)}
          </div>
        </div>
      </section>

      <LocalCall locale={locale} />

      {editorial && <section className={styles.wrap + " " + styles.familyFeature} aria-label={locale === "es" ? "Un día en familia" : "A day together in Gatlinburg"}>
        <div><p className={styles.eyebrow}>{locale === "es" ? "Una escapada en familia" : "Make it a family day"}</p>
          <h2>{locale === "es" ? "Los mejores recuerdos empiezan con tiempo juntos." : "Have more time together."}</h2>
          <p>{locale === "es" ? "Estaciona una vez, pasea a tu ritmo y descarga una búsqueda de fotos familiar gratuita." : "Park once, walk at your own pace, and try our free family picture hunt. A little planning leaves more time for the fun."}</p>
          <Link href={fieldGuideForLanguage(locale) + "#free-resources"} className={styles.primary}>{locale === "es" ? "Recursos gratis" : "Get the free family guide"}</Link>
        </div><div className={styles.heroFilm}><FamilyOutingVideo locale={locale === "es" ? "es" : "en"} compact /></div>
      </section>}

      {editorial && <section id="watch-smokies" className={styles.wrap + " " + styles.videoFeature} aria-labelledby="video-heading">
        <SmokiesVideo spanish={locale === "es"} />
        <div><p className={styles.eyebrow}>{locale === "es" ? "Mira antes de viajar" : "Watch before you go"}</p>
          <h2 id="video-heading">{locale === "es" ? "Un paseo por los Smokies." : "Take a walk in the Smokies."}</h2>
          <p>{locale === "es" ? "Recorre Little River Trail con este video de Visit Gatlinburg: naturaleza, agua y bosque, sin música. Después, consulta las condiciones del parque para preparar tu propia aventura." : "Follow Little River Trail in this video from Visit Gatlinburg: real forest, flowing water and natural sounds, without music. Then check park conditions to plan your own adventure."}</p>
          <div className={styles.videoLinks}>
            <a className={styles.primary} href="https://hikesmoky.com/">{locale === "es" ? "Explora los senderos" : "Explore hiking trails"}</a>
            <a className={styles.inlineLink} href="https://www.youtube.com/@SmokyInsider">{locale === "es" ? "Canal de Smoky Insider" : "Smoky Insider on YouTube"}</a>
          </div>
        </div>
      </section>}

      <SmokiesNetwork locale={locale} />

      <div className={styles.wrap}>
        <nav className={styles.quick} aria-label={t?.quickLabel ?? "Explore by interest"}>
          {quickLinks.map(({label, type, href}, index) => <Link key={href} href={href === "/field-guide" ? fieldGuideForLanguage(locale) : href === "/events" && locale === "es" ? "/es/events" : href}><Icon name={type}/><span>{t?.quick[index] ?? label}</span></Link>)}
        </nav>
      </div>

      <section className={styles.wrap + " " + styles.toolsSection} aria-labelledby="tools-heading">
        <header className={styles.sectionHeader}><div><p className={styles.eyebrow}>{t?.useful[0] ?? "Pack the useful stuff"}</p><h2 id="tools-heading">{t?.useful[1] ?? "Save yourself a wasted drive."}</h2><p>{t?.useful[2] ?? "Three things worth checking before you pull out."}</p></div></header>
        <div className={styles.toolGrid + " " + styles.editorialGrid}>
          {tools.map(({label,body,href,photo,note,tag}, index) => <Link key={href} href={href === "/field-guide" ? fieldGuideForLanguage(locale) : href === "/today" && locale === "es" ? "/es/today" : href}>
            <div className={styles.cardPhoto}><Image src={photos+photo} alt="" sizes="(max-width: 600px) 90vw, (max-width: 860px) 48vw, 32vw" unoptimized={editorial} fill /><small>{note}</small></div>
            <div className={styles.editorialCopy}><p className={styles.eyebrow}>{t?.cards[index]?.[0] ?? tag}</p><h3>{t?.cards[index]?.[1] ?? label}</h3><p>{t?.cards[index]?.[2] ?? body}</p><span aria-hidden="true">→</span></div>
          </Link>)}
        </div>
      </section>

      <section className={styles.wrap + " " + styles.signupSection} aria-labelledby="trip-notes-heading">
        <div className={styles.signup}>
          <div>
            <p className={styles.eyebrow}>{t?.parking[0] ?? "Smokies trip notes"}</p>
            <h2 id="trip-notes-heading">{t?.parking[1] ?? "Don’t spend your first hour looking for parking."}</h2>
            <p>{t?.parking[2] ?? "Get a first parking choice and a backup for Gatlinburg, Pigeon Forge and the national park."}</p>
          </div>
          <div>
            {getNewsletterConfig() ? <NewsletterForm copy={t?.signup} /> : null}
            <Link className={styles.inlineLink} href="/parking-timing-cheat-sheet">{t?.parkingLink ?? "Open the free parking guide"} <span aria-hidden="true">&nbsp;→</span></Link>
          </div>
        </div>
      </section>

      <section className={styles.wrap + " " + styles.lastSection} aria-labelledby="plan-heading">
        <div className={styles.plan}>
          <div><p className={styles.eyebrow}>{t?.planner[0] ?? "Make it your trip"}</p><h2 id="plan-heading">{t?.planner[1] ?? "Put a good Smokies day together."}</h2><p>{t?.planner[2] ?? "Tell us where you’re staying, who’s coming, and how much time you have. Save the stops that work for you."}</p></div>
          <Link className={styles.primary} href="/start-planning">{t?.plannerLink ?? "Start planning"}</Link>
        </div>
      </section>
    </main>
  );
}
