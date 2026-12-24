import { cityParks, craftMap, craftMembers, craftPlan, craftStops, gatlinburgLocalReviewed, localStopDirections, parkStops, trolleyOverview, trolleyPolicies } from "@/data/gatlinburg-local-stops";
import styles from "@/app/field-guide/field-guide.module.css";

const copy = {
  en: {
    title: "A Gatlinburg day away from the busiest blocks",
    craftTitle: "Arts & Crafts loop: choose by what you want to see",
    craftIntro: "The community sits east of downtown. Head east along US 321, then take Glades Road toward Buckhorn Road and reconnect with the East Parkway for the eight-mile loop. You don't need to drive all of it: the four stops below are grouped on Glades Road.",
    craftTip: "Pick two makers whose work interests you, then take a break at the soda fountain if it is open. A listed shop is not a promise of opening hours or live demonstrations. Call ahead or check the current member listing before going.",
    map: "Community map",
    trip: "Official loop directions",
    members: "Browse the craft directory",
    trolley: "The Yellow trolley serves the craft community only at certain times of year. Confirm current route operation and your return trip before relying on it.",
    route: "Trolley map and service",
    policy: "Seasonal route policy",
    parks: "Which city park fits your group?",
    parkIntro: "Choose a playground, sports or riverside break based on where you are already heading. These are city parks, not national park trailheads. Check municipal updates and current weather before leaving.",
    city: "Official city park overview",
    recreation: "City recreation updates",
    source: "Official details / contact",
    directions: "Directions",
    checked: "Public visitor sources checked",
    endorsement: "Editorial suggestions, not paid listings or live availability.",
  },
  es: {
    title: "Un día en Gatlinburg lejos de las calles más concurridas",
    craftTitle: "Ruta de artesanías: elige según tus intereses",
    craftIntro: "La comunidad está al este del centro. Toma la US 321 hacia el este, sigue Glades Road hasta Buckhorn Road y vuelve a East Parkway para completar el circuito de ocho millas (unos 13 km). No hace falta recorrerlo entero: las cuatro paradas están agrupadas en Glades Road.",
    craftTip: "Elige dos talleres que te interesen y, si está abierta, descansa en la heladería. Que una tienda figure en la lista no garantiza sus horarios ni las demostraciones en vivo. Llama antes o consulta su ficha actual.",
    map: "Mapa de la comunidad (inglés)",
    trip: "Ruta oficial del circuito (inglés)",
    members: "Directorio de artesanos (inglés)",
    trolley: "El tranvía amarillo visita la comunidad de artesanos solo en ciertos periodos del año. Verifica que la ruta esté operativa y cómo regresar antes de depender de ella.",
    route: "Mapa y servicio del tranvía (inglés)",
    policy: "Normas de la ruta de temporada (inglés)",
    parks: "¿Qué parque municipal le conviene a tu grupo?",
    parkIntro: "Elige una zona de juegos, una actividad deportiva o un descanso junto al río según tu destino. Son parques de la ciudad, no puntos de acceso a senderos del parque nacional. Consulta las novedades municipales y el clima antes de salir.",
    city: "Guía oficial de parques municipales (inglés)",
    recreation: "Novedades municipales (inglés)",
    source: "Detalles y contacto oficiales (inglés)",
    directions: "Cómo llegar",
    checked: "Fuentes públicas consultadas",
    endorsement: "Selección editorial, no anuncios pagados ni disponibilidad en tiempo real.",
  },
} as const;

export function GatlinburgLocalStops({ locale }: { locale: "en" | "es" }) {
  const t = copy[locale];
  const stops = (items: typeof craftStops) => <div className={styles.localStopList}>
    {items.map((stop) => <article key={stop.name} className={styles.localStop}>
      <h4>{stop.name}</h4>
      <p className={styles.localStopLocation}>{stop.location[locale]}</p>
      <p>{stop.reason[locale]}</p>
      <div className={styles.localStopLinks}>
        <a href={localStopDirections(stop.destination)} aria-label={`${t.directions}: ${stop.name}`}>{t.directions}</a>
        <a href={stop.source} aria-label={`${t.source}: ${stop.name}`}>{t.source}</a>
      </div>
    </article>)}
  </div>;
  return <section id="gatlinburg-craft-loop" className={styles.localStops} aria-labelledby="gatlinburg-local-title">
    <h2 id="gatlinburg-local-title">{t.title}</h2>
    <h3>{t.craftTitle}</h3>
    <p>{t.craftIntro}</p>
    <div className={styles.localStopLinks}><a href={craftMap}>{t.map}</a><a href={craftPlan}>{t.trip}</a><a href={craftMembers}>{t.members}</a></div>
    {stops(craftStops)}
    <p>{t.craftTip}</p>
    <p>{t.trolley}</p>
    <div className={styles.localStopLinks}><a href={trolleyOverview}>{t.route}</a><a href={trolleyPolicies}>{t.policy}</a></div>
    <h3 id="gatlinburg-city-parks">{t.parks}</h3>
    <p>{t.parkIntro}</p>
    {stops(parkStops)}
    <div className={styles.localStopLinks}><a href={cityParks}>{t.city}</a><a href="https://www.gatlinburgtn.gov/page/recreation">{t.recreation}</a></div>
    <p className={styles.note}>{t.checked}: <time dateTime={gatlinburgLocalReviewed}>{gatlinburgLocalReviewed}</time>. {t.endorsement}</p>
  </section>;
}
