"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { SiteIdentity } from "@/components/site-mark";
import { VisitorLanguageSwitcher, useVisitorLanguage } from "./visitor-language-switcher";
import { fieldGuideForLanguage, homeForLanguage, languageOfPath, visitorLanguages, type VisitorLanguage } from "@/lib/visitor-language";

const primaryNav = [
  { label: "Eat", href: "/eat" },
  { label: "Do", href: "/do" },
  { label: "See", href: "/see" },
  { label: "Today", href: "/today" },
  { label: "Guide", href: "/field-guide" },
  { label: "Plan", href: "/start-planning" },
  { label: "Stay", href: "/stay" },
  { label: "My Plan", href: "/my-plan" },
];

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
      { label: "Go", href: "/go" },
      { label: "Do", href: "/do" },
      { label: "See", href: "/see" },
      { label: "Eat", href: "/eat" },
      { label: "Stay", href: "/stay" },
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
  const navHref = (href: string) => href === "/field-guide" ? fieldGuideForLanguage(visitorLanguage) : href;
  const drawerId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Keep browser document language aligned with the actual route, not a saved preference.
  // Localized main elements also carry their own language in server-rendered HTML.
  useEffect(() => {
    const routeLanguage = languageOfPath(pathname) ?? "en";
    document.documentElement.lang = visitorLanguages.find(({ id }) => id === routeLanguage)?.tag ?? "en";
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 861px)");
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
    <header className="standard-site-header">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="standard-site-header-visual">
        <div className="standard-site-header-inner">
          <Link className="standard-site-brand" href={visitorHome} aria-label="Smoky Insider home">
            <SiteIdentity />
            <span className="standard-site-tagline">Find your next stop in the Smokies</span>
          </Link>

          <nav className="standard-site-nav-shell" aria-label="Primary navigation">
            <div className="standard-site-nav">
              {primaryNav.filter((link) => link.href !== "/my-plan").map((link) => (
                <Link
                  aria-current={isCurrent(pathname, navHref(link.href)) ? "page" : undefined}
                  href={navHref(link.href)}
                  key={link.href}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>

          <div className="standard-site-header-actions">
            <Link className="standard-site-action standard-site-action-primary" href="/my-plan" aria-current={isCurrent(pathname, "/my-plan") ? "page" : undefined}>
              My Plan
            </Link>
            <button
              type="button"
              ref={toggleRef}
              className="menu-toggle"
              aria-expanded={open}
              aria-controls={drawerId}
              onClick={() => {
                setLanguageOpen(false);
                setOpen((value) => !value);
              }}
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </div>

      <VisitorLanguageSwitcher
        pathname={pathname}
        open={languageOpen}
        onOpenChange={(value) => {
          if (value) setOpen(false);
          setLanguageOpen(value);
        }}
      />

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
        <nav aria-label="Mobile menu">
          {primaryNav.map((link) => (
            <Link
              aria-current={isCurrent(pathname, navHref(link.href)) ? "page" : undefined}
              href={navHref(link.href)}
              key={`mobile-${link.href}`}
              onClick={() => setOpen(false)}
            >
              {link.label}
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
  return (
    <footer className="standard-site-footer">
      <SmokiesNetwork locale={visitorLanguage} compact />
      <div className="standard-site-footer-inner">
        <div className="standard-site-footer-brand">
          <SiteIdentity compact />
          <p>
            Independent Smoky Mountains trip planning for Gatlinburg, Pigeon Forge,
            Sevierville, Townsend and Great Smoky Mountains National Park.
          </p>
          <small>
            Not affiliated with the National Park Service, Dollywood or any tourism board.
            Time-sensitive facts link to the official source.
          </small>
        </div>
        <nav className="standard-site-footer-links" aria-label="Site sections">
          {footerLinkGroups.map((group) => (
            <div className="standard-site-footer-group" key={group.title}>
              <p className="standard-site-footer-heading">{group.title}</p>
              {group.links.map((link) => link.href.startsWith("https://") ? (
                <a href={link.href} key={link.href} lang={visitorLanguage === "es" ? "es" : "en"}>
                  {link.href === "https://www.youtube.com/@SmokyInsider"
                    ? visitorLanguage === "es" ? "Smoky Insider en YouTube" : link.label
                    : visitorLanguage === "es" ? "Vols4Vets: recursos para veteranos" : "Vols4Vets: veteran resources"}
                </a>
              ) : (
                <Link href={link.href === "/field-guide" ? fieldGuideForLanguage(visitorLanguage) : link.href} key={link.href}>
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </nav>
      </div>
      <div className="standard-site-footer-bottom">
        <span>&copy; {new Date().getFullYear()} Smoky Insider</span>
        <span>
          Photography: NPS public-domain images, NARA, and{" "}
          <Link href="/photo-credits">credited Wikimedia work</Link>. Kuwohi east view: Acroterion,{" "}
          <a href="https://creativecommons.org/licenses/by-sa/4.0/" rel="license">CC BY-SA 4.0</a>.
        </span>
      </div>
    </footer>
  );
}
