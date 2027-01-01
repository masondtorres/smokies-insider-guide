import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/guide";
import { getTodayConditions, type WeatherPlace } from "@/lib/conditions";
import { todayAlternates } from "@/lib/visitor-language";
import { breadcrumbSchema, webPageSchema } from "@/lib/seoSchema";
import "../../decision-tools.css";

export const revalidate = 900;
const title = "Hoy en los Smokies: clima, cierres y estacionamiento";
const description = "Antes de salir hacia Gatlinburg, Pigeon Forge o el parque nacional, consulta el pronóstico por altitud, avisos, cierres, tráfico y transporte en sus fuentes oficiales.";
export const metadata: Metadata = { title, description, alternates: { canonical: "/es/today", languages: todayAlternates }, openGraph: { title, description, url: "/es/today", locale: "es_US" } };

function checked(iso: string) {
  return new Intl.DateTimeFormat("es-US", { timeZone: "America/New_York", dateStyle: "medium", timeStyle: "short" }).format(new Date(iso)) + " (hora del Este)";
}
const sourceCopy: Record<string, [string, string]> = {
  "park-roads": ["Carreteras y senderos del parque", "Confirma que estén abiertos tanto tu destino como la carretera de acceso."],
  "parking-tag": ["Permiso de estacionamiento del parque", "Si estacionas más de 15 minutos dentro del parque, normalmente necesitas un permiso. No se exige permiso el 15 de febrero, 14 de junio, 25 de agosto, 27 de octubre ni 11 de noviembre de 2027. Consulta las reglas vigentes del NPS; no se garantiza un espacio y pueden aplicarse otras tarifas o reservas."],
  tdot: ["Tráfico en las carreteras estatales", "Consulta los incidentes y la circulación antes de salir hacia otra localidad."],
  "gatlinburg-parking": ["Estacionamiento de Gatlinburg", "Consulta la información municipal antes de entrar al centro. Ten un estacionamiento alternativo."],
  "events-pf": ["Eventos de Pigeon Forge", "Comprueba si hay desfiles, festivales u otros eventos que puedan cambiar tu recorrido."],
  "events-gatlinburg": ["Eventos de Gatlinburg", "Confirma fecha, lugar y horario del evento directamente con el organizador."],
  dollywood: ["Calendario de Dollywood", "Revisa el horario de la fecha en que piensas visitar el parque."],
  "trolley-gburg": ["Trolley de Gatlinburg", "Confirma la ruta y el último viaje de regreso antes de dejar el auto."],
  "trolley-pf": ["Trolley de Pigeon Forge", "Comprueba la ruta vigente y si funciona el día de tu visita."],
};

function Weather({ weather, heading }: { weather: WeatherPlace; heading: string }) {
  const period = weather.status === "available" ? weather.period : null;
  return <div>
    <h2>{heading}</h2>
    {period ? <p><strong lang="en">{period.shortForecast}</strong>{period.temperature != null ? <span> · {period.temperature} °{period.temperatureUnit}</span> : null}<br/><small>Pronóstico original del NWS en inglés.</small></p> :
      <p>No se pudo actualizar el pronóstico. Consulta directamente la fuente oficial.</p>}
    <p className="today-meta">Consulta: {checked(weather.checkedAt)}. <a href={weather.sourceUrl}>Oficina del Servicio Meteorológico Nacional (NWS)</a>.</p>
  </div>;
}

export default async function SpanishTodayPage() {
  const conditions = await getTodayConditions();
  return <main className="today-page" lang="es">
    <header className="today-hero">
      <p className="home-kicker">Antes de salir</p>
      <h1>¿Qué debo comprobar hoy en los Smokies?</h1>
      <p>Compara el pronóstico del pueblo con el de la montaña. Luego confirma el acceso, el estacionamiento y los horarios del destino. No des por abierto un camino solo porque aparece en el mapa.</p>
      <p className="today-checked">Último intento de consulta meteorológica: {checked(conditions.checkedAt)}. No es un informe de tráfico en vivo. Los datos originales del NWS y algunos sitios oficiales están en inglés.</p>
      <p><Link href="/today" hrefLang="en" lang="en">English version</Link></p>
    </header>
    <div className="today-board">
      <section className="today-block" aria-labelledby="road-closures">
        <p className="today-flag">Cierres de carreteras · Fuentes oficiales</p>
        <h2 id="road-closures">Comprueba las carreteras antes de conducir</h2>
        <p>Esta página no verifica en tiempo real si una carretera está abierta o cerrada. El hielo, la nieve, los árboles caídos y el mantenimiento pueden provocar cierres sin previo aviso. Que un cierre no aparezca aquí no significa que la carretera esté abierta.</p>
        {Date.parse(conditions.checkedAt) < Date.parse("2027-01-02T15:00:00Z") && <p><strong>Aviso del NPS, 1 de enero de 2027:</strong> El cierre de la US 441 / Newfound Gap Road entre Gatlinburg y Cherokee estaba previsto para las 6 p. m. (hora del Este). No se ha confirmado aquí la reapertura. Consulta el estado oficial del NPS antes de conducir.</p>}
        <ul>
          <li><a href="https://www.nps.gov/grsm/planyourvisit/conditions.htm" hrefLang="en">Cierres y avisos vigentes del NPS</a>, incluida Newfound Gap Road (US 441).</li>
          <li><a href="https://www.nps.gov/grsm/planyourvisit/seasonalroads.htm" hrefLang="en">Calendario de carreteras estacionales del NPS</a>.</li>
          <li><a href="https://smartway.tn.gov/" hrefLang="en">Incidentes y tráfico en Tennessee: TDOT SmartWay</a>.</li>
        </ul>
        <p className="today-meta">Enlaces oficiales comprobados el 1 de enero de 2027. Consulta las fuentes inmediatamente antes de salir.</p>
      </section>
      <section className="today-block" aria-labelledby="trail-closures">
        <p className="today-flag">Cierres de senderos · Servicio de Parques Nacionales</p>
        <h2 id="trail-closures">Comprueba el sendero y su carretera de acceso</h2>
        {Date.parse(conditions.checkedAt) < Date.parse("2027-01-08T16:00:00Z") ? (
          <>
            <p>Restricciones seleccionadas de la lista oficial del NPS, consultada el 1 de enero de 2027 (actualización oficial del 16 de diciembre de 2026). No es una lista completa ni en tiempo real; las reaperturas no están verificadas.</p>
            <ul>
              <li>Laurel Falls Trail: cerrado por obras desde Fighting Creek Gap Road hasta el cruce con Little Greenbrier y Cove Mountain.</li>
              <li>Big Creek Trail: las primeras dos millas hasta Mouse Creek Falls están abiertas; después de las cascadas, el sendero está cerrado.</li>
              <li>Senderos Gunter Fork y Swallow Fork: cerrados.</li>
            </ul>
          </>
        ) : <p>La información del 1 de enero ha caducado. El estado actual de los senderos no está verificado aquí; consulta la lista oficial a continuación.</p>}
        <p><a href="https://www.nps.gov/grsm/planyourvisit/temproadclose.htm" hrefLang="en">Lista oficial completa de cierres de senderos y carreteras del NPS (en inglés)</a>. Para información actualizada sobre senderos remotos o campamentos, llama al NPS al <a href="tel:+18654361297">(865) 436-1297</a>. Comprueba también el acceso al inicio del sendero y elige una alternativa antes de perder la señal.</p>
      </section>
      {Date.parse(conditions.checkedAt) < Date.parse("2027-01-15T17:00:00Z") && (
        <section className="today-block" aria-labelledby="cades-cove-closure">
          <p className="today-flag">Aviso del parque · Actualizado el 31 de diciembre de 2026</p>
          <h2 id="cades-cove-closure">Cades Cove cerrará durante dos semanas laborales de enero</h2>
          <p>Por la retirada de árboles peligrosos, Cades Cove y el circuito de Rich Mountain Trail estarán cerrados para vehículos, bicicletas y peatones del 4 al 8 y del 11 al 15 de enero de 2027. El parque prevé reabrir el valle a mediodía del viernes 8 para el fin de semana y nuevamente a mediodía del viernes 15.</p>
          <p>Elige otro destino los días de cierre y confirma el aviso vigente antes de conducir. <a href="https://www.nps.gov/grsm/learn/news/cades-cove-to-close-on-weekdays-for-hazard-tree-removal-jan-4-15.htm" hrefLang="en">Consulta el anuncio del Servicio de Parques Nacionales (en inglés)</a>.</p>
        </section>
      )}
      <section className="today-weather" aria-label="Pronóstico por altitud">
        <Weather weather={conditions.weatherTown} heading="Gatlinburg (zona baja)" />
        <Weather weather={conditions.weatherHighCountry} heading="Newfound Gap (alta montaña)" />
      </section>
      <section className="today-block">
        <p className="today-flag">Avisos meteorológicos</p>
        <h2>Alertas del NWS para la zona de Gatlinburg (TNZ074)</h2>
        {conditions.alertsStatus === "unavailable" ? <p>No se pudo consultar la lista de alertas. Comprueba la fuente antes de viajar.</p> :
          conditions.alerts.length === 0 ? <p>En la última consulta, el NWS no devolvió alertas activas para esta zona. Esto no garantiza que el camino esté libre de peligro.</p> :
          <ul lang="en">{conditions.alerts.map((alert, index) => <li key={index}><strong>{alert.event}.</strong> {alert.headline}</li>)}</ul>}
        <p className="today-meta"><a href={conditions.alertsSourceUrl}>Consulta los avisos vigentes en el NWS de Morristown</a>.</p>
      </section>
      <section className="today-block">
        <p className="today-flag">Antes de conducir</p>
        <h2>La montaña puede tener condiciones distintas al pueblo</h2>
        <p>Si hay hielo, tormentas o un cierre, no sigas hacia una carretera restringida. Comprueba el acceso al sendero antes de perder la señal del teléfono.</p>
        <p><a href="https://hikesmoky.com/es/">Consulta los senderos en HikeSmoky</a> y utiliza las fuentes oficiales para decidir si puedes hacer la excursión.</p>
      </section>
      <section className="today-block">
        <p className="today-flag">Fuentes oficiales</p>
        <h2>Comprueba lo que podría cambiar tu plan</h2>
        <div className="today-checks">
          {conditions.officialChecks.map(item => {
            const copy = sourceCopy[item.id];
            return copy ? <article key={item.id}><h3>{copy[0]}</h3><p>{copy[1]}</p><p className="today-meta"><a href={item.sourceUrl}>Abrir fuente: {item.sourceName}</a> · No se actualiza automáticamente aquí.</p></article> : null;
          })}
        </div>
      </section>
      <section className="today-block today-backup">
        <p className="today-flag">Plan alternativo</p>
        <h2>No pierdas el día por un cierre o por mal tiempo</h2>
        <p>Elige una alternativa en la misma localidad antes de salir. Revisa las opciones para lluvia y el estacionamiento de Gatlinburg en nuestra guía en español.</p>
        <p><Link href="/es/field-guide">Abrir la guía de viaje en español</Link></p>
        <p><Link href="/es/field-guide#gatlinburg-parking-choice">Comparar los estacionamientos de Gatlinburg</Link></p>
      </section>
    </div>
    <JsonLd data={{ ...webPageSchema({path:"/es/today", title, description, dateModified:"2027-01-01"}), inLanguage:"es" }} />
    <JsonLd data={breadcrumbSchema([{name:"Inicio",url:"/es"},{name:"Hoy",url:"/es/today"}])} />
  </main>;
}
