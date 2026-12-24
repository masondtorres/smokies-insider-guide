import Link from "next/link";
import styles from "@/app/field-guide/field-guide.module.css";

const cityParking = "https://www.gatlinburgtn.gov/page/parking";
const cityHome = "https://www.gatlinburgtn.gov/";
const visitorParking = "https://www.gatlinburg.com/plan/parking/";
const trolley = "https://www.gatlinburg.com/things-to-do/trolley/";

export function GatlinburgParkingChoice({ locale }: { locale: "en" | "es" }) {
  const es = locale === "es";
  const options = [
    { name: "Aquarium Parking Garage", address: "161 Greystone Heights Road", description: es ? "Primera opción si vas al acuario o necesitas conectar con el centro de tranvías." : "First choice for the aquarium or a transfer at the trolley hub.", map: "https://maps.google.com/?q=161+Greystone+Heights+Road,+Gatlinburg,+TN" },
    { name: "McMahan / Parkway Parking Garage", address: "520 Parkway", description: es ? "Primera opción cuando tu visita se centra en los comercios y restaurantes de Parkway. También sirve como alternativa al garaje del acuario si el paseo de ida y vuelta te conviene." : "First choice for a day around Parkway shops and restaurants. Also a backup to the Aquarium garage if the walk there and back suits your group.", map: "https://maps.google.com/?q=520+Parkway,+Gatlinburg,+TN" },
    { name: es ? "Estacionamiento disuasorio (Park & Ride)" : "Park & Ride", address: es ? "Centro de Bienvenida, Banner Road · Ayuntamiento, US-321" : "Welcome Center, Banner Road · City Hall, US-321", description: es ? "Ambos ofrecen estacionamiento gratuito con conexión al tranvía gratuito. Elige el que corresponde a tu ruta de llegada si prefieres evitar conducir por el centro." : "Both offer free parking with access to the free trolley. Pick the one on your approach if you prefer to avoid driving downtown.", map: trolley },
  ];
  return (
    <section id="gatlinburg-parking-choice" className={styles.localStops} aria-labelledby="gatlinburg-parking-choice-title" lang={locale}>
      <h2 id="gatlinburg-parking-choice-title">{es ? "Dónde estacionar en Gatlinburg" : "Where to park in Gatlinburg"}</h2>
      <p>{es ? "Elige primero según tu destino, no por el primer garaje que veas. Antes de entrar al centro, consulta la disponibilidad que publica la ciudad." : "Choose based on your destination, not the first garage you see. Before driving downtown, check the availability information published by the city."}</p>
      <div className={styles.localStopList}>
        {options.map(({ name, address, description, map }, index) => <div className={styles.localStop} key={name}>
          <h3 style={{margin:0,fontSize:"1.12rem"}}>{name}</h3>
          <p className={styles.localStopLocation}>{address}</p>
          <p>{description}</p>
          <div className={styles.localStopLinks}><a href={map}>{index === 2 ? (es ? "Rutas y mapa del tranvía (inglés)" : "Trolley routes and map") : (es ? "Cómo llegar" : "Directions")}</a></div>
        </div>)}
      </div>
      <p>{es ? "Si tu primera opción está llena, revisa la alternativa una vez. Si el tranvía es práctico para tu grupo, considera el Park & Ride en vez de dar vueltas por Parkway. Antes de estacionarte, confirma la última salida de regreso para tu parada y los posibles cambios de servicio en días festivos. Comprueba también las rutas accesibles si las necesitas." : "If your first choice is full, check the backup once. If the trolley works for your group, consider Park & Ride instead of circling Parkway. Before parking, confirm the final return trip for your stop and any holiday service changes. Check accessible routes if needed."}</p>
      <div className={styles.localStopLinks}>
        <a href={cityHome}>{es ? "Disponibilidad de garajes: Ayuntamiento (inglés)" : "Garage availability: City of Gatlinburg"}</a>
        <a href={cityParking}>{es ? "Estacionamiento municipal (inglés)" : "City parking information"}</a>
        <a href={visitorParking}>{es ? "Guía oficial de estacionamiento (inglés)" : "Official visitor parking guide"}</a>
        <a href={trolley}>{es ? "Horarios del tranvía (inglés)" : "Trolley schedules"}</a>
      </div>
      <p className={styles.note}>{es ? "Fuentes oficiales revisadas el 24 de diciembre de 2026; no mostramos plazas disponibles en tiempo real. " : "Official sources checked December 24, 2026; this page does not display live space counts. "}{es ? <Link href="/parking-traffic#gatlinburg-parking-choice">Versión en inglés</Link> : <Link href="/es/field-guide#gatlinburg-parking-choice" lang="es">Guía en español</Link>}</p>
    </section>
  );
}
