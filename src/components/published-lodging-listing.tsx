import Image from "next/image";
import { publishedBusinessListings } from "@/data/business-listings";
import styles from "./published-lodging-listing.module.css";

export function PublishedLodgingListing({ locale = "en" }: { locale?: "en" | "es" }) {
  const lodge = publishedBusinessListings.find((listing) => listing.id === "smoky-mountains-lodge");
  if (!lodge || !lodge.website || lodge.photos.length !== 2) return null;
  const es = locale === "es";
  return (
    <section className={styles.listing} id={lodge.id} aria-labelledby="lodge-name" lang={locale}>
      <div className={styles.photos}>
        <Image src={lodge.photos[0]} alt={es ? "Exterior iluminado de la cabaña entre los árboles al anochecer" : "The lodge lit up among trees at dusk"} width={1200} height={800} sizes="(max-width: 700px) 90vw, 550px" />
        <Image src={lodge.photos[1]} alt={es ? "Jacuzzi exterior cubierto con vista a las montañas" : "Covered outdoor hot tub overlooking the mountains"} width={1200} height={800} sizes="(max-width: 700px) 90vw, 550px" />
      </div>
      <div className={styles.copy}>
        <p className={styles.kicker}>{es ? "Alojamiento local · Wears Valley" : "Local lodging · Wears Valley"}</p>
        <h2 id="lodge-name">{lodge.name}</h2>
        <p className={styles.badge}>{es ? "Ficha gratuita, no patrocinada" : "Free standard listing · Not sponsored"}</p>
        <p>{es ? "Una cabaña de montaña para compartir con familia o amigos, con vistas, sala de juegos y jacuzzi exterior cubierto." : "A mountain cabin for families or friends who want room to spread out, with mountain views, a game room and a covered outdoor hot tub."}</p>
        <ul className={styles.facts}>
          <li>{es ? "Hasta 10 huéspedes · 3 dormitorios · 3 baños" : "Sleeps up to 10 · 3 bedrooms · 3 bathrooms"}</li>
          <li>{es ? "Dos camas king y una queen en dormitorios; cuatro camas individuales en la sala de juegos compartida." : "Two king beds and one queen in bedrooms; four twin beds in the shared game room."}</li>
          <li>{es ? "Sala de juegos con billar, ping-pong, futbolín y juegos de arcade. Cocina completa y lavandería." : "Game room with pool, ping-pong, foosball and arcade games; full kitchen and laundry."}</li>
          <li>{es ? "Piscina comunitaria de temporada, no privada; consulta las fechas con el anfitrión." : "Seasonal community pool, not private; confirm dates with the host."}</li>
        </ul>
        <p>{es ? "Buena base para explorar Townsend y Wears Valley. Calcula tiempo extra para Pigeon Forge y Gatlinburg según el tráfico y el estado de las carreteras." : "A useful base for exploring Townsend and Wears Valley. Allow extra time for Pigeon Forge and Gatlinburg depending on traffic and road conditions."}</p>
        <div className={styles.actions}>
          <a href={lodge.website} className={styles.primary}>{es ? "Sitio oficial de la cabaña" : "Visit the lodge website"} <span aria-hidden="true">↗</span></a>
          <a href="https://smokymountainslodge.com/things-to-do-wears-valley-tn/">{es ? "Guía local del anfitrión (inglés)" : "Host’s Wears Valley guide"} <span aria-hidden="true">↗</span></a>
        </div>
        <small>{es ? "Información facilitada por el alojamiento y contrastada con su sitio oficial el 24 de diciembre de 2026. Confirma disponibilidad, normas y accesibilidad directamente con el anfitrión. Fotos cortesía de Smoky Mountains Lodge, usadas con permiso." : "Owner-submitted information checked against the official property website December 24, 2026. Confirm availability, house rules and accessibility directly with the host. Photos courtesy of Smoky Mountains Lodge, used with permission."}</small>
      </div>
    </section>
  );
}
