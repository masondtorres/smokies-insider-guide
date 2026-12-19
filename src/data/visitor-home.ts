import type { TranslatedLanguage } from "@/lib/visitor-language";

type Card = [tag: string, title: string, description: string];
type Section = [tag: string, heading: string, description: string];
type VisitorHome = {
  title: string; description: string; hero: Section; action: string; fieldGuide: string;
  photoAlt: string; photoCaption: string; photoCredit: string; quickLabel: string; quick: string[];
  useful: Section; cards: Card[]; towns: Section; townLines: string[];
  parking: Section; parkingLink: string; planner: Section; plannerLink: string; english: string;
  signup: [label: string, submit: string, submitting: string, consent: string, privacy: string, saved: string, error: string];
};
export const visitorHomes: Record<TranslatedLanguage, VisitorHome> = {
  es: {
    title: "Planes en Gatlinburg y las Grandes Montañas Humeantes",
    description: "Elige una salida de tres horas en las Smokies: dónde estacionar, qué hacer y dónde comer. Cambia al plan de lluvia cuando quieras.",
    hero: ["Guía Smokies Insider", "Toma el desvío que vale la pena.", "Un paseo junto al río en vez de otra vuelta por la Parkway. Una visita bajo techo si llueve a cántaros. Empieza con un buen plan y consulta los mapas, el estacionamiento y las ofertas."],
    action: "Encuentra tu próxima parada", fieldGuide: "Abre la guía de la zona",
    photoAlt: "Amanecer dorado sobre las montañas desde el mirador del valle de Oconaluftee", photoCaption: "Amanecer en el mirador del valle de Oconaluftee", photoCredit: "Foto", quickLabel: "Explora por tema",
    quick: ["Qué hacer", "Dónde comer", "Paisajes y miradores", "Eventos", "Ofertas y visitas gratuitas", "Mapas y tranvías"],
    useful: ["Lo esencial", "Ahórrate un viaje en vano.", "Tres cosas que vale la pena consultar antes de salir."],
    cards: [
      ["Guía de la zona", "Oriéntate", "Mapas, tranvías y una primera opción para estacionar en cuatro localidades."],
      ["Hoy", "Infórmate antes de salir", "Consulta el tiempo según la altitud y los avisos oficiales del parque."],
      ["Ofertas y visitas gratuitas", "Pasa un buen día sin gastar de más", "Ideas gratuitas y formas reales de ahorrar. No compres una entrada solo para llenar la tarde."],
    ],
    towns: ["Explora por localidad", "Cuatro localidades, cuatro planes distintos.", "Elige el lugar que mejor vaya con lo que te apetece, no el que tenga más puntos en el mapa."],
    townLines: ["Aire de río, una fila para los panqueques y el parque muy cerca.", "Atracciones grandes. Haz una pausa junto al río entre una y otra.", "Dolly frente al juzgado y un centro que merece recorrerse sin prisas.", "Deja atrás la avenida principal y quédate un rato junto al Little River."],
    parking: ["Notas para tu viaje", "No pierdas la primera hora buscando dónde estacionar.", "Consulta una primera opción y una alternativa para Gatlinburg, Pigeon Forge y el parque nacional."],
    parkingLink: "Abre la guía gratuita de estacionamiento",
    planner: ["Hazlo a tu manera", "Arma un buen día en las Smokies.", "Indica dónde te alojas, con quién vienes y cuánto tiempo tienes. Guarda las paradas que te sirvan."],
    plannerLink: "Empieza a planificar", english: "Algunos enlaces llevan a páginas en inglés.",
    signup: ["Correo electrónico", "Suscríbete", "Suscribiendo…", "Al suscribirte, aceptas recibir correos de Smokies Insider.", "Política de privacidad", "Ya estás en la lista. La guía gratuita de estacionamiento está abajo.", "No pudimos confirmar la suscripción. Puedes volver a intentarlo o abrir la guía gratuita."],
  },
  de: {
    title: "Ausflugsideen für Gatlinburg und die Smoky Mountains",
    description: "Plane drei Stunden in den Smokies: mit Parkplatz, Ausflugsziel und einem Essen in der Nähe. Für vier Orte gibt es auch einen Regenplan.",
    hero: ["Smokies Insider Guide", "Ein Umweg, der sich lohnt.", "Ein Spaziergang am Fluss statt noch einer Runde auf dem Parkway. Ein Ziel unter Dach, wenn es schüttet. Such dir einen Ausflug aus und schau dann nach Karten, Parkplätzen und Angeboten."],
    action: "Finde deinen nächsten Stopp", fieldGuide: "Zum Reiseführer",
    photoAlt: "Goldener Sonnenaufgang über Bergkämmen am Aussichtspunkt im Oconaluftee Valley", photoCaption: "Sonnenaufgang am Oconaluftee Valley Overlook", photoCredit: "Foto", quickLabel: "Nach Thema entdecken",
    quick: ["Aktivitäten", "Essen gehen", "Aussichtspunkte", "Veranstaltungen", "Angebote und Gratisziele", "Karten und Trolleys"],
    useful: ["Praktisch für unterwegs", "Spar dir eine unnötige Fahrt.", "Drei Dinge, die du vor der Abfahrt prüfen solltest."],
    cards: [
      ["Der Reiseführer", "Finde dich zurecht", "Karten, Trolleys und eine erste Parkmöglichkeit in vier Orten."],
      ["Heute", "Gut informiert losfahren", "Prüfe das Wetter auf verschiedenen Höhenlagen und die offiziellen Parkmeldungen."],
      ["Angebote und Gratisziele", "Ein schöner Tag muss nicht teuer sein", "Kostenlose Ziele und echte Spartipps. Kauf kein Ticket nur, um den Nachmittag zu füllen."],
    ],
    towns: ["Die Orte kennenlernen", "Vier Orte, vier ganz verschiedene Tage.", "Wähle den Ort, auf den du Lust hast, nicht den mit den meisten Markierungen auf der Karte."],
    townLines: ["Flussluft, eine Schlange für Pancakes und der Park gleich um die Ecke.", "Große Attraktionen und eine Pause am Fluss zwischen all den Lichtern.", "Dolly vor dem Gerichtsgebäude und ein Ortskern, für den du dir Zeit nehmen solltest.", "Lass die Hauptstraße hinter dir und bleib ein bisschen am Little River."],
    parking: ["Notizen für unterwegs", "Verlier nicht die erste Stunde mit der Parkplatzsuche.", "Ein erster Parkplatz und eine Alternative für Gatlinburg, Pigeon Forge und den Nationalpark."],
    parkingLink: "Kostenlosen Parkplatzführer öffnen",
    planner: ["Dein Tag, dein Plan", "Stell dir einen schönen Tag in den Smokies zusammen.", "Gib an, wo du übernachtest, wer mitkommt und wie viel Zeit ihr habt. Speichere passende Stopps."],
    plannerLink: "Mit der Planung beginnen", english: "Einige Links führen zu englischsprachigen Seiten.",
    signup: ["E-Mail-Adresse", "Anmelden", "Anmeldung läuft…", "Mit der Anmeldung stimmst du E-Mails von Smokies Insider zu.", "Datenschutzerklärung", "Du bist angemeldet. Den kostenlosen Parkplatzführer findest du unten.", "Die Anmeldung konnte nicht bestätigt werden. Versuch es erneut oder öffne den kostenlosen Führer."],
  },
  "pt-br": {
    title: "O que fazer em Gatlinburg e nas Great Smoky Mountains",
    description: "Escolha um passeio de três horas nas Smokies com estacionamento, uma atração e um lugar para comer. Se chover, troque de plano.",
    hero: ["Guia Smokies Insider", "Faça um desvio que vale a pena.", "Uma caminhada à beira do rio em vez de mais uma volta pela Parkway. Um programa coberto quando cair um temporal. Escolha um bom passeio e confira mapas, estacionamento e ofertas."],
    action: "Escolha sua próxima parada", fieldGuide: "Abra o guia da região",
    photoAlt: "Nascer do sol dourado sobre as montanhas, visto do mirante do vale de Oconaluftee", photoCaption: "Nascer do sol no mirante do vale de Oconaluftee", photoCredit: "Foto", quickLabel: "Explore por tema",
    quick: ["O que fazer", "Onde comer", "Mirantes e paisagens", "Eventos", "Ofertas e passeios gratuitos", "Mapas e trolleys"],
    useful: ["O que vale conferir", "Evite uma viagem perdida.", "Três coisas que vale a pena consultar antes de sair."],
    cards: [
      ["Guia da região", "Encontre seu caminho", "Mapas, trolleys e uma primeira opção de estacionamento em quatro cidades."],
      ["Hoje", "Confira antes de sair", "Veja a previsão por altitude e os avisos oficiais do parque antes de pegar a estrada."],
      ["Ofertas e passeios gratuitos", "Aproveite sem gastar demais", "Passeios gratuitos e maneiras de economizar. Não compre ingresso só para preencher a tarde."],
    ],
    towns: ["Explore por cidade", "Quatro cidades, quatro dias bem diferentes.", "Escolha o lugar que combina com seu ritmo, não aquele com mais pontos no mapa."],
    townLines: ["Ar de rio, fila para panquecas e o parque logo adiante.", "Grandes atrações. Faça uma pausa junto ao rio entre tantas luzes.", "Dolly em frente ao fórum e um centro que vale conhecer sem pressa.", "Deixe a avenida principal para trás. Fique um pouco à beira do Little River."],
    parking: ["Dicas para a viagem", "Não gaste a primeira hora procurando vaga.", "Confira uma primeira opção e uma alternativa para Gatlinburg, Pigeon Forge e o parque nacional."],
    parkingLink: "Abra o guia gratuito de estacionamento",
    planner: ["Faça do seu jeito", "Monte um bom dia nas Smokies.", "Conte onde você vai ficar, quem vem junto e quanto tempo tem. Salve as paradas que combinam com a viagem."],
    plannerLink: "Comece a planejar", english: "Alguns links levam a páginas em inglês.",
    signup: ["E-mail", "Inscreva-se", "Inscrevendo…", "Ao se inscrever, você concorda em receber e-mails do Smokies Insider.", "Política de privacidade", "Você está na lista. O guia gratuito de estacionamento está abaixo.", "Não conseguimos confirmar sua inscrição. Tente novamente ou abra o guia gratuito."],
  },
  fr: {
    title: "Que faire à Gatlinburg et dans les Great Smoky Mountains",
    description: "Choisissez une sortie de trois heures dans les Smokies avec une idée de visite, où vous garer et où manger. Passez au programme pluie si besoin.",
    hero: ["Guide Smokies Insider", "Prenez le détour qui en vaut la peine.", "Une balade au bord de l’eau plutôt qu’un tour de plus sur la Parkway. Une visite à l’abri s’il pleut à verse. Choisissez une bonne sortie, puis consultez les cartes, les parkings et les bons plans."],
    action: "Choisir ma prochaine sortie", fieldGuide: "Ouvrir le guide pratique",
    photoAlt: "Lever de soleil doré sur les crêtes depuis le belvédère de la vallée d’Oconaluftee", photoCaption: "Lever de soleil au belvédère de la vallée d’Oconaluftee", photoCredit: "Photo", quickLabel: "Explorer par thème",
    quick: ["Que faire", "Où manger", "Points de vue", "Événements", "Offres et sorties gratuites", "Cartes et navettes"],
    useful: ["À garder sous la main", "Évitez un trajet pour rien.", "Trois choses à vérifier avant de prendre la route."],
    cards: [
      ["Le guide pratique", "Trouvez vos repères", "Cartes, navettes et une première idée de parking dans quatre villes."],
      ["Aujourd’hui", "Vérifiez avant de partir", "Consultez la météo selon l’altitude et les avis officiels du parc."],
      ["Offres et sorties gratuites", "Passez une belle journée sans trop dépenser", "Des sorties gratuites et de vraies façons d’économiser. Pas besoin de payer une entrée juste pour remplir l’après-midi."],
    ],
    towns: ["Explorer par ville", "Quatre villes, quatre façons de passer la journée.", "Choisissez la ville qui vous tente, pas celle qui a le plus de points sur la carte."],
    townLines: ["L’air de la rivière, une file pour les pancakes et le parc à deux pas.", "De grandes attractions. Faites une pause au bord de l’eau entre deux visites.", "Dolly devant le palais de justice et un centre à découvrir sans se presser.", "Quittez l’avenue principale et restez un moment au bord de la Little River."],
    parking: ["Conseils pour le séjour", "Ne passez pas la première heure à chercher une place.", "Une première option de stationnement et un plan B pour Gatlinburg, Pigeon Forge et le parc national."],
    parkingLink: "Ouvrir le guide gratuit des parkings",
    planner: ["À vous de choisir", "Préparez une belle journée dans les Smokies.", "Indiquez où vous logez, qui vient avec vous et de combien de temps vous disposez. Enregistrez les étapes qui vous conviennent."],
    plannerLink: "Commencer à préparer ma journée", english: "Certains liens mènent à des pages en anglais.",
    signup: ["Adresse e-mail", "S’inscrire", "Inscription…", "En vous inscrivant, vous acceptez de recevoir les e-mails de Smokies Insider.", "Politique de confidentialité", "Vous êtes sur la liste. Le guide gratuit des parkings se trouve ci-dessous.", "Impossible de confirmer votre inscription. Réessayez ou ouvrez le guide gratuit."],
  },
};
