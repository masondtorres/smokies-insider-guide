"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { SiteIdentity } from "@/components/site-mark";
import { VisitorLanguageSwitcher, useVisitorLanguage } from "./visitor-language-switcher";
import { fieldGuideForLanguage, homeForLanguage, visitorLanguages, type VisitorLanguage } from "@/lib/visitor-language";

const portfolioSites = [
  { label: "Smoky Insider", href: "https://www.smokyinsider.com/" },
  { label: "HikeSmoky", href: "https://hikesmoky.com/" },
  { label: "Coal Bucket Whiskey", href: "https://coalbucketwhiskey.com/" },
  { label: "Vols4Vets", href: "https://www.vols4vets.com/" },
  { label: "GT Playbook", href: "https://www.gtplaybook.com/" },
  { label: "Towers Books", href: "https://towersbooks.com/" },
  { label: "Mason D. Torres", href: "https://masondtorres.com/" },
  { label: "Local Trade Garden", href: "https://localtradegarden.com/" },
] as const;

const socialChannels = [
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61597707012903" },
  { label: "YouTube", href: "https://www.youtube.com/@SmokyInsider" },
  { label: "Rumble", href: "https://rumble.com/c/c-8009610" },
] as const;

const primaryNav = [
  { label: "Explore", href: "/see" },
  { label: "Things to do", href: "/do" },
  { label: "Hike", href: "https://hikesmoky.com/" },
  { label: "Eat", href: "/eat" },
  { label: "Drink", href: "https://coalbucketwhiskey.com/" },
  { label: "Stay", href: "/stay" },
  { label: "Events", href: "/events" },
  { label: "Today", href: "/today" },
  { label: "Guide", href: "/field-guide" },
  { label: "Plan", href: "/start-planning" },
  { label: "My Plan", href: "/my-plan" },
];

const footerGoLabels: Record<VisitorLanguage, string> = {
  en: "Get around the Smokies",
  es: "Cómo moverse (en inglés)",
  de: "Unterwegs (auf Englisch)",
  "pt-br": "Como circular (em inglês)",
  fr: "Se déplacer (en anglais)",
};

const footerLinkGroups = [
  {
    title: "Plan",
    links: [
      { label: "Start planning", href: "/start-planning" },
      { label: "Field guide: maps, trolleys & deals", href: "/field-guide" },
      { label: "Today's conditions", href: "/today" },
      { label: "My Plan", href: "/my-plan" },
      { label: "Parking & traffic", href: "/parking-traffic" },
      { label: "Where to stay", href: "/where-to-stay" },
      { label: "Rainy-day backup", href: "/rainy-day" },
    ],
  },
  {
    title: "Places",
    links: [
      { label: footerGoLabels.en, href: "/go" },
      { label: "Do", href: "/do" },
          { label: "Eat", href: "/eat" },
      { label: "Stay", href: "/stay" },
      { label: "Blog: Hidden Gems", href: "/blog" },
      { label: "Smoky Insider on YouTube", href: "https://www.youtube.com/@SmokyInsider" },
    ],
  },
  {
    title: "Trust",
    links: [
      { label: "About", href: "/about" },
      { label: "Editorial policy", href: "/editorial-policy" },
      { label: "Source policy", href: "/source-and-verification-policy" },
      { label: "Report a correction", href: "/corrections" },
      { label: "Photo credits", href: "/photo-credits" },
      { label: "Privacy", href: "/privacy" },
      { label: "Vols4Vets", href: "https://vols4vets.com/" },
    ],
  },
  {
    title: "Business",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "Advertise", href: "/advertise" },
      { label: "Deals", href: "/deals" },
      { label: "Affiliate disclosure", href: "/affiliate-disclosure" },
      { label: "Sponsored content", href: "/sponsored-content-policy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];

const spanishFooterTitles: Record<string, string> = {
  "Plan": "Planificar",
  "Places": "Lugares",
  "Trust": "Información del sitio",
  "Business": "Empresas"
};

const spanishFooterLabels: Record<string, string> = {
  "/start-planning": "Empezar a planificar (en inglés)",
  "/field-guide": "Guía: mapas, tranvías y ofertas",
  "/today": "Condiciones de hoy",
  "/my-plan": "Mi plan (en inglés)",
  "/parking-traffic": "Estacionamiento y tráfico (en inglés)",
  "/where-to-stay": "Dónde alojarse (en inglés)",
  "/rainy-day": "Planes para días de lluvia (en inglés)",
  "/go": "Cómo moverse (en inglés)",
  "/do": "Qué hacer (en inglés)",
  "/eat": "Dónde comer (en inglés)",
  "/stay": "Alojamiento (en inglés)",
  "/blog": "Blog: Rincones por descubrir",
  "https://www.youtube.com/@SmokyInsider": "Smoky Insider en YouTube",
  "/about": "Quiénes somos (en inglés)",
  "/editorial-policy": "Política editorial (en inglés)",
  "/source-and-verification-policy": "Fuentes y verificación (en inglés)",
  "/corrections": "Informar de un error (en inglés)",
  "/photo-credits": "Créditos fotográficos (en inglés)",
  "/privacy": "Privacidad (en inglés)",
  "https://vols4vets.com/": "Vols4Vets: recursos para veteranos (en inglés)",
  "/contact": "Contacto (en inglés)",
  "/advertise": "Publicidad (en inglés)",
  "/deals": "Ofertas (en inglés)",
  "/affiliate-disclosure": "Aviso de afiliación (en inglés)",
  "/sponsored-content-policy": "Contenido patrocinado (en inglés)",
  "/terms": "Condiciones de uso (en inglés)"
};

function isCurrent(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function GlobalSiteHeader() {
  const pathname = usePathname();
  return <HeaderForPath key={pathname} pathname={pathname} />;
}

function HeaderForPath({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const visitorLanguage = useVisitorLanguage();
  const visitorHome = homeForLanguage(visitorLanguage);
  const scenicHome = pathname === "/" || pathname === "/es";
  const drinkHref = visitorLanguage === "es" ? "https://coalbucketwhiskey.com/es/" : "https://coalbucketwhiskey.com/";
  const hikeHref = visitorLanguage === "es" ? "https://hikesmoky.com/es/" : "https://hikesmoky.com/";
  const hikeLabel = visitorLanguage === "es" ? "Senderismo" : "Hike";
  const hikeAccessLabel = visitorLanguage === "es" ? "Senderismo: HikeSmoky (sitio asociado)" : "Hike: HikeSmoky (sister site)";
  const drinkLabel = visitorLanguage === "es" ? "Beber" : "Drink";
  const drinkAccessLabel = visitorLanguage === "es" ? "Beber: Coal Bucket Whiskey (sitio asociado)" : "Drink: Coal Bucket Whiskey (sister site)";
  const navHref = (href: string) => href === "/field-guide" ? fieldGuideForLanguage(visitorLanguage) : href === "/events" && visitorLanguage === "es" ? "/es/events" : href === "/today" && visitorLanguage === "es" ? "/es/today" : href;
  const spanishMenuLabels: Record<string, string> = {
    "/see": "Explorar",
    "/do": "Qué hacer",
    "/eat": "Comer",
    "/stay": "Alojamiento",
    "/events": "Eventos",
    "/today": "Hoy",
    "/field-guide": "Guía de la zona",
    "/start-planning": "Planificar",
    "/my-plan": "Mi plan",
  };
  const drawerId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 1061px)");
    const onResize = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener("change", onResize);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      desktop.removeEventListener("change", onResize);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header lang={visitorLanguage === "es" ? "es" : "en"} className={`standard-site-header signature-header${scenicHome ? " signature-scenic" : ""}`}>
      <a className="skip-link" href="#main-content" lang="en">
        Skip to content
      </a>
      <div className="signature-header-grid">
        <Link className="signature-brand" href={visitorHome} aria-label="Smoky Insider home">
          <svg className="signature-mark" aria-hidden="true" viewBox="0 0 92 100" fill="none">
            <circle cx="63" cy="23" r="11" fill="#f3a138" />
            <path d="M6 65 34 29 51 51 63 38 87 65" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="m7 76 25-16 20 9 17-13 18 20M14 86l23-7 19 6 17-4" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M18 94h55" stroke="#f3a138" strokeWidth="3" strokeLinecap="round" />
          </svg>
          <span className="signature-wordmark">
            <span>SMOKY</span><span>INSIDER</span>
            <small>{visitorLanguage === "es" ? "TU GUÍA DE LOS SMOKIES" : "YOUR SMOKIES GUIDE"}</small>
          </span>
        </Link>
        <div className="signature-utility">
          <nav aria-label={visitorLanguage === "es" ? "Sitios asociados y redes sociales" : "Related sites and social channels"}>
            <details className="portfolio-disclosure" onToggle={(event) => { if (event.currentTarget.open) event.currentTarget.parentElement?.querySelectorAll<HTMLDetailsElement>("details.portfolio-disclosure").forEach((item) => { if (item !== event.currentTarget) item.open = false; }); }} onKeyDown={(event) => { if (event.key === "Escape") { event.currentTarget.open = false; event.currentTarget.querySelector("summary")?.focus(); } }}>
              <summary>{visitorLanguage === "es" ? "Nuestros sitios" : "Our Websites"}</summary>
              <ul className="portfolio-panel" aria-label={visitorLanguage === "es" ? "Nuestros sitios" : "Our Websites"}>
                {portfolioSites.map((site) => <li key={site.href}><a href={site.href} aria-current={site.label === "Smoky Insider" ? "page" : undefined}>{site.label}</a></li>)}
              </ul>
            </details>
            <a className="signature-veterans" href="https://www.vols4vets.com/">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 22V2m1 2c5-4 8 3 14-1v12c-6 4-9-3-14 1" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><path d="M6 7h5M6 10h5m3-3 4-1m-4 4 4-1m-4 4 4-1" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg>
              {visitorLanguage === "es" ? "Veteranos" : "Veterans"}
            </a>
            <details className="portfolio-disclosure portfolio-follow" onToggle={(event) => { if (event.currentTarget.open) event.currentTarget.parentElement?.querySelectorAll<HTMLDetailsElement>("details.portfolio-disclosure").forEach((item) => { if (item !== event.currentTarget) item.open = false; }); }} onKeyDown={(event) => { if (event.key === "Escape") { event.currentTarget.open = false; event.currentTarget.querySelector("summary")?.focus(); } }}>
              <summary>{visitorLanguage === "es" ? "Síguenos" : "Follow"}</summary>
              <ul className="portfolio-panel" aria-label={visitorLanguage === "es" ? "Síguenos" : "Follow"}>
                {socialChannels.map((channel) => <li key={channel.href}><a href={channel.href} target="_blank" rel="noopener noreferrer">{channel.label}</a></li>)}
              </ul>
            </details>
            <Link className="signature-my-plan" href="/my-plan">{visitorLanguage === "es" ? "Mi plan" : "My Plan"}</Link>
          </nav>
          <VisitorLanguageSwitcher pathname={pathname} open={languageOpen} onOpenChange={(value) => { if (value) setOpen(false); setLanguageOpen(value); }} />
        </div>
        <nav className="signature-main-nav" aria-label={visitorLanguage === "es" ? "Navegación principal" : "Primary navigation"}>
          {[
            { href: "/see", en: "Explore", es: "Explorar" },
            { href: "/do", en: "Things to do", es: "Qué hacer" },
            { href: "https://hikesmoky.com/", en: "Hike", es: "Senderismo" },
            { href: "/eat", en: "Eat", es: "Comer" },
            { href: "https://coalbucketwhiskey.com/", en: "Drink", es: "Beber" },
            { href: "/stay", en: "Places to stay", es: "Alojamiento" },
            { href: "/events", en: "Events", es: "Eventos" },
          ].map((link) => link.href === "https://coalbucketwhiskey.com/" ? <a key={link.href} href={drinkHref} aria-label={drinkAccessLabel}>{drinkLabel}</a> : link.href === "https://hikesmoky.com/" ? <a key={link.href} href={hikeHref} aria-label={hikeAccessLabel}>{hikeLabel}</a> : <Link key={link.href} href={navHref(link.href)} aria-current={isCurrent(pathname, navHref(link.href)) ? "page" : undefined}>{visitorLanguage === "es" ? link.es : link.en}</Link>)}
        </nav>
        <div className="signature-actions">
          <button type="button" ref={toggleRef} className="signature-menu" aria-expanded={open} aria-controls={drawerId}
            onClick={() => { setLanguageOpen(false); setOpen((value) => !value); }}>
            {open ? (visitorLanguage === "es" ? "Cerrar" : "Close") : (visitorLanguage === "es" ? "Menú" : "Menu")}
          </button>
          <Link className="signature-free" href={fieldGuideForLanguage(visitorLanguage) + (visitorLanguage === "en" || visitorLanguage === "es" ? "#free-resources" : "")}>{visitorLanguage === "es" ? "RECURSOS GRATIS" : "FREE RESOURCES"}</Link>
        </div>
      </div>
      {scenicHome && <div className="signature-scenic-credit">
        <Link href="/photo-credits">{visitorLanguage === "es" ? "Vista desde Kuwohi · Foto" : "View from Kuwohi · Photo"}: Acroterion · CC BY-SA 4.0</Link>
      </div>}
      {open ? (
        <button
          type="button"
          className="mobile-drawer-backdrop"
          aria-hidden="true"
          tabIndex={-1}
          onClick={() => { setOpen(false); toggleRef.current?.focus(); }}
        />
      ) : null}

      <div
        className={`mobile-drawer${open ? " is-open" : ""}`}
        id={drawerId}
        hidden={!open}
      >
        <nav aria-label={visitorLanguage === "es" ? "Menú móvil" : "Mobile menu"}>
          {primaryNav.map((link) => link.href === "https://coalbucketwhiskey.com/" ? (
            <a href={drinkHref} aria-label={drinkAccessLabel} key={link.href} onClick={() => setOpen(false)}>{drinkLabel}</a>
          ) : link.href === "https://hikesmoky.com/" ? (
            <a href={hikeHref} aria-label={hikeAccessLabel} key={link.href} onClick={() => setOpen(false)}>{hikeLabel}</a>
          ) : (
            <Link
              aria-current={isCurrent(pathname, navHref(link.href)) ? "page" : undefined}
              href={navHref(link.href)}
              key={`mobile-${link.href}`}
              onClick={() => setOpen(false)}
            >
              {visitorLanguage === "es" ? spanishMenuLabels[link.href] ?? link.label : link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

const networkCopy: Record<VisitorLanguage, { title: string; descriptions: [string, string, string]; current: string }> = {
  en: { title: "Explore the Smokies", descriptions: ["Whole-trip guide", "Trails & outdoors", "Spirits Trail"], current: "You’re here" },
  es: { title: "Descubre los Smokies", descriptions: ["Guía para todo el viaje", "Senderos y naturaleza", "Ruta de destilerías y bodegas"], current: "Estás aquí" },
  de: { title: "Entdecke die Smokies", descriptions: ["Reiseführer für den ganzen Urlaub", "Wanderwege und Natur", "Brennereien und Weingüter"], current: "Du bist hier" },
  "pt-br": { title: "Explore os Smokies", descriptions: ["Guia para a viagem toda", "Trilhas e natureza", "Rota de destilarias e vinícolas"], current: "Você está aqui" },
  fr: { title: "Explorez les Smokies", descriptions: ["Guide de voyage complet", "Randonnées et nature", "Route des distilleries et vignobles"], current: "Vous êtes ici" },
};

export function SmokiesNetwork({ locale, compact = false }: { locale: VisitorLanguage; compact?: boolean }) {
  const copy = networkCopy[locale];
  const suffix = locale === "en" ? "/" : `/${locale}/`;
  const languageTag = visitorLanguages.find(({ id }) => id === locale)?.tag ?? "en";
  return (
    <nav className={`smokies-network${compact ? " smokies-network-compact" : ""}`} aria-label={copy.title} lang={languageTag}>
      <div className="smokies-network-heading"><span className="smokies-network-title">{copy.title}</span></div>
      <div className="smokies-network-items">
        <div className="smokies-network-current">
          <span className="smokies-network-name">Smoky Insider</span>
          <span className="smokies-network-description">{copy.descriptions[0]} <span className="smokies-network-status">· {copy.current}</span></span>
        </div>
        <a className="smokies-network-link" href={`https://hikesmoky.com${suffix}`}>
          <span><span className="smokies-network-name">HikeSmoky</span><span className="smokies-network-description">{copy.descriptions[1]}</span></span><span aria-hidden="true" className="smokies-network-arrow">↗</span>
        </a>
        <a className="smokies-network-link" href={`https://coalbucketwhiskey.com${suffix}`}>
          <span><span className="smokies-network-name">Coal Bucket Whiskey</span><span className="smokies-network-description">{copy.descriptions[2]}</span></span><span aria-hidden="true" className="smokies-network-arrow">↗</span>
        </a>
      </div>
    </nav>
  );
}

export function GlobalSiteFooter() {
  const visitorLanguage = useVisitorLanguage();
  const isSpanish = visitorLanguage === "es";
  const footerLabel = (link: { label: string; href: string }) => {
    if (isSpanish) return spanishFooterLabels[link.href] ?? link.label;
    if (link.href === "/go") return footerGoLabels[visitorLanguage];
    if (link.href === "https://vols4vets.com/") return "Vols4Vets: veteran resources";
    return link.label;
  };
  return (
    <footer lang={isSpanish ? "es" : "en"} className="standard-site-footer">
      <SmokiesNetwork locale={visitorLanguage} compact />
      <div className="standard-site-footer-inner">
        <div className="standard-site-footer-brand">
          <SiteIdentity compact />
          <p>
            {isSpanish
              ? "Guía independiente para planificar viajes a Gatlinburg, Pigeon Forge, Sevierville, Townsend y el Parque Nacional de las Grandes Montañas Humeantes."
              : "Independent Smoky Mountains trip planning for Gatlinburg, Pigeon Forge, Sevierville, Townsend and Great Smoky Mountains National Park."}
          </p>
          <small>
            {isSpanish
              ? "No estamos afiliados al Servicio de Parques Nacionales, Dollywood ni a ninguna oficina de turismo. La información que puede cambiar enlaza con la fuente oficial."
              : "Not affiliated with the National Park Service, Dollywood or any tourism board. Time-sensitive facts link to the official source."}
          </small>
        </div>
        <nav className="standard-site-footer-links" aria-label={isSpanish ? "Secciones del sitio" : "Site sections"}>
          {footerLinkGroups.map((group) => (
            <div className="standard-site-footer-group" key={group.title}>
              <p className="standard-site-footer-heading">{isSpanish ? spanishFooterTitles[group.title] ?? group.title : group.title}</p>
              {group.links.map((link) => link.href.startsWith("https://") ? (
                <a href={link.href} key={link.href} lang={isSpanish ? "es" : "en"}>
                  {footerLabel(link)}
                </a>
              ) : (
                <Link href={link.href === "/field-guide" ? fieldGuideForLanguage(visitorLanguage) : link.href === "/today" && isSpanish ? "/es/today" : link.href === "/blog" && isSpanish ? "/es/blog" : link.href} key={link.href} lang={isSpanish ? "es" : link.href === "/go" ? (visitorLanguages.find(({ id }) => id === visitorLanguage)?.tag ?? "en") : "en"}>
                  {footerLabel(link)}
                </Link>
              ))}
            </div>
          ))}
        </nav>
      </div>
      <div className="standard-site-footer-bottom">
        <span>&copy; {new Date().getFullYear()} Smoky Insider</span>
        <span>
          {isSpanish ? "Fotografías: imágenes del NPS de dominio público, NARA y " : "Photography: NPS public-domain images, NARA, and "}
          <Link href="/photo-credits">{isSpanish ? "créditos de Wikimedia (en inglés)" : "credited Wikimedia work"}</Link>. {isSpanish ? "Vista este desde Kuwohi: Acroterion, " : "Kuwohi east view: Acroterion, "}
          <a href="https://creativecommons.org/licenses/by-sa/4.0/" rel="license">CC BY-SA 4.0</a>.
        </span>
      </div>
    </footer>
  );
}
