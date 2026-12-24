import type { VisitorLanguage } from "@/lib/visitor-language";
import styles from "@/app/field-guide/field-guide.module.css";

const sources = [
  "https://www.gatlinburg.com/things-to-do/trolley/",
  "https://www.gatlinburgtn.gov/article/2265432",
  "https://greatsmokyartsandcrafts.com/community-map/",
] as const;

type Stop = readonly [name: string, detail: string, sourceLabel: string];
type StarterCopy = {
  title: string;
  intro: string;
  stops: readonly [Stop, Stop, Stop];
  hunt: string;
  photos: readonly [string, string, string];
  trolleyAccess?: readonly [detail: string, policyLabel: string];
};

const copy: Record<VisitorLanguage, StarterCopy> = {
  en: {
    title: "Gatlinburg Starter Pack",
    intro: "Pick one of these stops for your first few hours. Save the others for another day rather than crossing town three times.",
    stops: [
      ["Skip the downtown parking search", "Coming from Pigeon Forge? Start at the free Park & Ride at the Gatlinburg Welcome Center on Banner Road. From November through April, the published system schedule is 10:30 a.m.–10 p.m.; May through October it is 8:30 a.m.–midnight. Check your route, holiday service and the last return before boarding.", "Trolley map and Park & Ride"],
      ["Give kids a playground break", "Trade your next attraction for a stop at Mynatt Park on Historic Nature Trail. The city playground has an inclusive spinning ride and specially designed swings. It’s a good stop when the kids need room to play, not another line.", "City playground details"],
      ["Pick two craft stops, not the whole loop", "Use the Arts & Crafts Community map to choose two nearby studios on the eight-mile loop. Check their hours individually and confirm demonstrations before counting on one.", "Arts & Crafts Community map"],
    ],
    trolleyAccess: ["All city trolleys have wheelchair lifts and can be boarded at marked stops. The official map and hours were checked December 23, 2026; check current service before travel.", "Accessibility and route policies"],
    hunt: "Three things to spot on foot",
    photos: ["A trolley at a marked stop", "A handmade shop sign", "A reflection in the river from a public walkway"],
  },
  es: {
    title: "Gatlinburg para empezar",
    intro: "Elige una de estas paradas para tus primeras horas. Guarda las demás para otro día en vez de cruzar la ciudad tres veces.",
    stops: [
      ["Evita buscar estacionamiento en el centro", "¿Vienes de Pigeon Forge? Deja el auto en el estacionamiento gratuito del Gatlinburg Welcome Center, en Banner Road. De noviembre a abril, el horario general publicado es de 10:30 a. m. a 10 p. m.; de mayo a octubre, de 8:30 a. m. a medianoche. Confirma tu ruta, el servicio en días festivos y la última salida de regreso antes de subir.", "Mapa del tranvía y estacionamientos"],
      ["Haz una pausa para que jueguen los niños", "Cambia la siguiente atracción por Mynatt Park, en Historic Nature Trail. La zona de juegos municipal tiene un juego giratorio inclusivo y columpios adaptados. Es una buena opción si los niños necesitan jugar en vez de volver a hacer fila.", "Información municipal sobre la zona de juegos"],
      ["Elige dos talleres, no toda la ruta", "Usa el mapa de Arts & Crafts Community para elegir dos talleres cercanos en el circuito de ocho millas. Consulta los horarios de cada uno y confirma si habrá demostraciones.", "Mapa de Arts & Crafts Community"],
    ],
    trolleyAccess: ["Todos los tranvías municipales tienen elevadores para sillas de ruedas y se puede subir en las paradas señalizadas. Consultamos el mapa y el horario oficiales el 23 de diciembre de 2026; verifica el servicio actual antes de salir.", "Accesibilidad y normas del tranvía"],
    hunt: "Tres cosas que puedes buscar a pie",
    photos: ["Un tranvía en una parada señalizada", "Un letrero hecho a mano", "Un reflejo en el río desde un paseo público"],
  },
  de: {
    title: "Gatlinburg für den ersten Besuch",
    intro: "Such dir für die ersten Stunden eines dieser Ziele aus. Heb dir die anderen für einen weiteren Tag auf, statt dreimal quer durch die Stadt zu fahren.",
    stops: [
      ["Kein Parkplatzsuchen in der Innenstadt", "Kommst du aus Pigeon Forge? Parke kostenlos am Gatlinburg Welcome Center an der Banner Road. Schau vor dem Einsteigen auf die Trolley-Karte und prüfe die Rückfahrt.", "Trolley-Karte und Park & Ride"],
      ["Eine Spielplatzpause für die Kinder", "Statt der nächsten Attraktion geht’s in den Mynatt Park am Historic Nature Trail. Auf dem städtischen Spielplatz gibt es eine inklusive Drehscheibe und speziell gestaltete Schaukeln. Gut, wenn die Kinder spielen statt anstehen wollen.", "Spielplatzinfos der Stadt"],
      ["Zwei Werkstätten statt der ganzen Runde", "Such auf der Karte der Arts & Crafts Community zwei nahe Werkstätten entlang der acht Meilen langen Runde aus. Prüfe die Öffnungszeiten einzeln und frag vorher nach Vorführungen.", "Karte der Arts & Crafts Community"],
    ],
    hunt: "Drei Dinge, die du zu Fuß entdecken kannst",
    photos: ["Einen Trolley an einer ausgeschilderten Haltestelle", "Ein handgemachtes Ladenschild", "Eine Spiegelung im Fluss von einem öffentlichen Weg aus"],
  },
  "pt-br": {
    title: "Gatlinburg para a primeira visita",
    intro: "Escolha uma destas paradas para as primeiras horas. Deixe as outras para outro dia, sem atravessar a cidade três vezes.",
    stops: [
      ["Evite procurar vaga no centro", "Vindo de Pigeon Forge? Estacione de graça no Gatlinburg Welcome Center, na Banner Road. Confira o mapa do trolley e a viagem de volta antes de embarcar.", "Mapa do trolley e estacionamentos"],
      ["Uma pausa para as crianças brincarem", "Troque a próxima atração pelo Mynatt Park, na Historic Nature Trail. O parquinho municipal tem um brinquedo giratório inclusivo e balanços adaptados. É uma boa parada quando as crianças precisam brincar, não entrar em outra fila.", "Informações da prefeitura sobre o parquinho"],
      ["Escolha dois ateliês, não a volta inteira", "Use o mapa da Arts & Crafts Community para escolher dois ateliês próximos no circuito de oito milhas. Confira os horários de cada um e confirme se haverá demonstrações.", "Mapa da Arts & Crafts Community"],
    ],
    hunt: "Três coisas para procurar a pé",
    photos: ["Um trolley em uma parada sinalizada", "Uma placa de loja feita à mão", "Um reflexo no rio visto de um caminho público"],
  },
  fr: {
    title: "Gatlinburg pour une première visite",
    intro: "Choisissez une seule de ces étapes pour les premières heures. Gardez les autres pour un autre jour plutôt que de traverser la ville trois fois.",
    stops: [
      ["Évitez de chercher une place en centre-ville", "Vous arrivez de Pigeon Forge ? Laissez la voiture au parking relais gratuit du Gatlinburg Welcome Center, sur Banner Road. Consultez le plan de la navette et vérifiez le trajet retour avant de monter.", "Plan de la navette et parkings relais"],
      ["Une pause jeux pour les enfants", "Remplacez la prochaine attraction par un arrêt au Mynatt Park, sur Historic Nature Trail. L’aire de jeux municipale dispose d’un tourniquet accessible et d’une balançoire inclusive. Pratique quand les enfants ont surtout envie de jouer.", "Infos municipales sur l’aire de jeux"],
      ["Deux ateliers plutôt que toute la boucle", "Repérez deux ateliers proches l’un de l’autre sur le circuit de huit miles de l’Arts & Crafts Community. Vérifiez les horaires de chacun et renseignez-vous sur les démonstrations avant de partir.", "Carte de l’Arts & Crafts Community"],
    ],
    hunt: "Trois choses à repérer à pied",
    photos: ["Une navette à un arrêt signalé", "Une enseigne faite à la main", "Un reflet dans la rivière depuis un chemin public"],
  },
};

export function GatlinburgStarter({ locale }: { locale: VisitorLanguage }) {
  const t = copy[locale];
  return <section id="gatlinburg-starter" className={styles.starter} aria-labelledby="gatlinburg-starter-title">
    <h2 id="gatlinburg-starter-title">{t.title}</h2>
    <p>{t.intro}</p>
    <ol>
      {t.stops.map(([name, detail, sourceLabel], i) => <li key={sources[i]}>
        <strong>{name}</strong> <span>{detail}</span>{" "}
        <a href={sources[i]}>{sourceLabel}</a>
        {i === 2 && (locale === "en" || locale === "es") && <p><a href="#gatlinburg-craft-loop">{locale === "en" ? "Choose actual studios and park stops" : "Elige talleres y parques concretos"}</a></p>}
        {i === 0 && t.trolleyAccess && <p>{t.trolleyAccess[0]}{" "}
          <a href="https://www.gatlinburg.com/things-to-do/trolley/policies/">{t.trolleyAccess[1]}</a>
        </p>}
      </li>)}
    </ol>
    <fieldset>
      <legend>{t.hunt}</legend>
      {t.photos.map((photo) => <label key={photo}><input type="checkbox" /> {photo}</label>)}
    </fieldset>
    {(locale === "en" || locale === "es") && <div className={styles.localStopLinks}>
      <a href="/resources/smoky-insider-family-picture-hunt.pdf" download aria-describedby="family-picture-hunt-description">{locale === "en" ? "Download the free family picture hunt (PDF)" : "Descarga gratis la búsqueda de fotos familiar (PDF)"}</a>
      <p id="family-picture-hunt-description">{locale === "en" ? "Two letter-size pages: English on page 1, Spanish on page 2. Eight things to notice together, with space to sketch. Print only the language you need. No signup, purchase or prize." : "Dos páginas tamaño carta: inglés en la página 1 y español en la página 2. Ocho detalles para descubrir juntos, con espacio para dibujar. Imprime solo tu idioma. Sin registro, compras ni premios."}</p>
    </div>}
  </section>;
}

export function gatlinburgStarterTitle(locale: VisitorLanguage) {
  return copy[locale].title;
}
