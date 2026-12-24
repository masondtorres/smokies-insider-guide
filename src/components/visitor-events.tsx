import type { Metadata } from "next";
import Link from "next/link";
import { eventCalendars, eventReviewedOn, upcomingVisitorEvents, type EventLanguage } from "@/data/visitor-events";

const copy = {
  en: {
    title: "Smoky Mountains Events and What’s On",
    description: "Find seasonal Smokies events, compare Gatlinburg and Pigeon Forge celebrations, discover Winterfest lights and official local event calendars.",
    heading: "What’s happening in the Smokies?",
    intro: "Find a good reason to get out tonight or plan your next visit. Start with the highlights below, then confirm the details with the event organizer.",
    highlights: "Upcoming seasonal highlights",
    checked: "Source schedules checked",
    warning: "Schedules can change with weather or organizer decisions. Times are Eastern; confirm before leaving. This is a curated guide, not a live event feed.",
    source: "Event details",
    calendars: "Find events for your dates",
    calendarLabel: "Official calendar",
    plan: "Make getting there easier",
    tip: "Choose an event near where you are staying. Decide where to park, allow for traffic and check transport service for the day of your visit.",
    guide: "Maps and trolleys",
    today: "Today’s conditions (English)",
    submit: "Organizing an event? Submit it for review (English).",
  },
  es: {
    title: "Eventos en las Grandes Montañas Humeantes",
    description: "Encuentra eventos de temporada, compara celebraciones en Gatlinburg y Pigeon Forge, descubre las luces de Winterfest y calendarios oficiales.",
    heading: "¿Qué está pasando en los Smokies?",
    intro: "Encuentra un buen motivo para salir esta noche o planea tu próxima visita. Empieza con estas opciones y confirma los detalles con los organizadores.",
    highlights: "Próximos eventos de temporada",
    checked: "Programación consultada",
    warning: "El clima o los organizadores pueden cambiar los horarios. Hora del este de EE. UU.; confirma antes de salir. Esta es una selección editorial, no un calendario en vivo.",
    source: "Detalles del evento (inglés)",
    calendars: "Encuentra eventos para tus fechas",
    calendarLabel: "Calendario oficial (inglés)",
    plan: "Cómo llegar sin complicaciones",
    tip: "Elige un evento cerca de tu alojamiento. Decide dónde estacionar, reserva tiempo para el tráfico y verifica el servicio de transporte para el día de tu visita.",
    guide: "Mapas y tranvías",
    today: "Condiciones de hoy (inglés)",
    submit: "¿Organizas un evento? Envíalo para revisión (inglés).",
  },
} as const;

export function eventsMetadata(locale: EventLanguage): Metadata {
  const path = locale === "en" ? "/events" : "/es/events";
  return {
    title: copy[locale].title,
    description: copy[locale].description,
    alternates: { canonical: path, languages: { en: "/events", es: "/es/events", "x-default": "/events" } },
    openGraph: { title: copy[locale].title, description: copy[locale].description, url: path },
  };
}

export function VisitorEvents({ locale }: { locale: EventLanguage }) {
  const t = copy[locale];
  const highlights = upcomingVisitorEvents();
  return (
    <main className="destination-page" lang={locale}>
      <section className="destination-hero">
        <p className="eyebrow">{locale === "en" ? "Events · East Tennessee" : "Eventos · Este de Tennessee"}</p>
        <h1>{t.heading}</h1>
        <p>{t.intro}</p>
        <Link href={locale === "en" ? "/es/events" : "/events"} lang={locale === "en" ? "es" : "en"}>{locale === "en" ? "Ver en español" : "Read in English"}</Link>
      </section>
      {highlights.length > 0 && <section className="destination-section">
        <div className="destination-heading"><h2>{t.highlights}</h2></div>
        <p>{t.checked}: <time dateTime={eventReviewedOn}>{eventReviewedOn}</time>. {t.warning}</p>
        <div className="destination-grid">
          {highlights.map((event) => <article className="destination-card" key={event.id}>
            <p className="eyebrow">{event.date[locale]}</p>
            <h3>{event.title[locale]}</h3>
            <p>{event.body[locale]}</p>
            <a href={event.href}>{t.source} · {event.source}</a>
          </article>)}
        </div>
      </section>}
      <section className="destination-section">
        <div className="destination-heading"><h2>{t.calendars}</h2></div>
        <div className="destination-grid">
          {eventCalendars.map((calendar) => <article className="destination-card" key={calendar.href}>
            <h3>{calendar.name[locale]}</h3>
            <p>{calendar.body[locale]}</p>
            <a href={calendar.href}>{t.calendarLabel} · {calendar.name[locale]}</a>
          </article>)}
        </div>
      </section>
      <section className="destination-section">
        <div className="destination-heading"><h2>{t.plan}</h2></div>
        <p>{t.tip}</p>
        <div className="destination-actions">
          <Link href={locale === "en" ? "/field-guide" : "/es/field-guide"}>{t.guide}</Link>
          <Link href={locale === "es" ? "/es/today" : "/today"}>{t.today}</Link>
        </div>
        <p style={{ marginTop: "1.5rem" }}><Link href="/contact">{t.submit}</Link></p>
      </section>
    </main>
  );
}
