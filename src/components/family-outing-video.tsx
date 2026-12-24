import Link from "next/link";
import styles from "@/app/field-guide/field-guide.module.css";

const englishTranscript = "Park once. Make a day of it. Try the free Park & Ride at the Gatlinburg Welcome Center. Check your trolley route. Walk a little. Turn back when ready. Pick a short walk along the Gatlinburg Trail. Check official park conditions first. Find the little details: spot a handmade sign, an old wooden detail, or moving water from a safe public walkway. Eight things to spot together, one printable page, space to sketch, and no race to finish. English or Spanish. Make a memory, not a checklist. Download the free family picture hunt at smokyinsider.com. Tap Free Resources.";
const spanishSummary = "Estaciona una vez y disfruta del día. Usa el estacionamiento gratuito del Centro de Bienvenida de Gatlinburg y consulta la ruta del tranvía. Da un paseo corto por el Gatlinburg Trail y vuelve cuando quieras. Comprueba los avisos oficiales del parque. Busca detalles: un letrero hecho a mano, una pieza de madera antigua o agua en movimiento desde un paseo público seguro. La búsqueda de fotos familiar tiene ocho ideas en una sola página y espacio para dibujar. Gratis en inglés y español. Visita smokyinsider.com y elige Recursos gratis.";

export function FamilyOutingVideo({ locale, compact = false }: { locale: "en" | "es"; compact?: boolean }) {
  const spanish = locale === "es";
  if (compact) return (
    <section aria-labelledby="home-family-video-title" style={{ minWidth: 0 }}>
      <h2 id="home-family-video-title" style={{ fontSize: "1.35rem", lineHeight: 1.2, marginBottom: ".55rem" }}>{spanish ? "Un día en familia en Gatlinburg" : "A Gatlinburg family day"}</h2>
      <video controls preload="none" playsInline poster="/resources/smoky-insider-gatlinburg-family-poster.jpg" aria-label={spanish ? "Video familiar de Gatlinburg, texto en inglés, sin sonido" : "Gatlinburg family outing, English captions, silent"} aria-describedby="home-family-video-note" style={{ width: "100%", height: "auto", aspectRatio: "16/9", display: "block", background: "#102e44" }}>
        <source src="/resources/smoky-insider-gatlinburg-family.mp4" type="video/mp4" />
        <a href="/resources/smoky-insider-gatlinburg-family.mp4">{spanish ? "Abrir el video" : "Open the video"}</a>
      </video>
      <p id="home-family-video-note" style={{ margin: ".55rem 0 0", fontSize: ".9rem" }}>{spanish ? "33 segundos · Sin sonido · Texto en inglés · Fotos históricas." : "33 seconds · Silent · English captions · Historical photographs."}{" "}
        <Link href={spanish ? "/es/field-guide#family-outing-video-title" : "/field-guide#family-outing-video-title"}>{spanish ? "Resumen en español, transcripción y créditos" : "Transcript and photo credits"}</Link>
      </p>
    </section>
  );
  return (
    <section className={styles.familyVideo} aria-labelledby="family-outing-video-title">
      <h3 id="family-outing-video-title">{spanish ? "Un día en familia en Gatlinburg" : "A Gatlinburg family day: park once, walk a little, find the details"}</h3>
      <p>{spanish ? "Video de 33 segundos, sin sonido y con texto en inglés. Fotos históricas, no imágenes en vivo. Resumen en español a continuación." : "A 33-second silent visual guide with English on-screen captions. Historical photographs, not live conditions."}</p>
      <div className={styles.familyVideoGrid}>
        {/* All speech-independent information is available as the exact transcript below. */}
        <video controls preload="none" playsInline poster="/resources/smoky-insider-gatlinburg-family-poster.jpg" aria-label={spanish ? "Video familiar de Gatlinburg, texto en inglés, sin sonido" : "Gatlinburg family outing, English captions, silent"} aria-describedby="family-outing-video-transcript">
          <source src="/resources/smoky-insider-gatlinburg-family.mp4" type="video/mp4" />
          {spanish ? "Tu navegador no admite este video." : "Your browser does not support this video."}
          <a href="/resources/smoky-insider-gatlinburg-family.mp4">{spanish ? "Abrir el video" : "Open the video"}</a>
        </video>
        <div id="family-outing-video-transcript">
          {spanish
            ? <p>{spanishSummary}</p>
            : <p>Make the outing fit your family. Print one page in English or Spanish above, choose a few details to notice, and check current trolley service and park conditions before leaving.</p>}
          <details>
            <summary>{spanish ? "Transcripción completa en inglés" : "Read the full video transcript"}</summary>
            <p lang="en">{englishTranscript}</p>
          </details>
          {!spanish && <p><Link href="/es/field-guide#free-resources" lang="es">Resumen en español</Link></p>}
          <div className={styles.localStopLinks}>
            <a href="https://www.gatlinburg.com/things-to-do/trolley/">{spanish ? "Tranvía (inglés)" : "Trolley routes"}</a>
            <a href="https://www.nps.gov/grsm/planyourvisit/conditions.htm">{spanish ? "Condiciones del parque (inglés)" : "Park conditions"}</a>
          </div>
        </div>
      </div>
      <p className={styles.familyVideoCredits}>
        {spanish ? "Fotos recortadas y animadas: " : "Photos, cropped and animated: "}
        <a href="https://commons.wikimedia.org/wiki/File:Gatlinburg,_Tennessee_IMG_6789.jpg">Macdon</a> (<a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>); <a href="https://www.nps.gov/thingstodo/hike-the-gatlinburg-trail.htm">NPS</a> ({spanish ? "dominio público" : "public domain"}). <Link href="/photo-credits">{spanish ? "Créditos de fotos (inglés)" : "Photo credits"}</Link>.
      </p>
    </section>
  );
}
