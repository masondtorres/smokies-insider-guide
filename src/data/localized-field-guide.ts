import type { VisitorLanguage } from "@/lib/visitor-language";
type TextLink = [title: string, description: string];
type TownCopy = [title: string, tip: string, firstMove: string, ...officialLinkNames: string[]];
type FieldGuideCopy = {
  title: string; description: string; hero: [eyebrow: string, heading: string, summary: string];
  nav: string; parkJump: string; photo: [alt: string, credit: string]; quickLabel: string;
  quick: [TextLink, TextLink, TextLink]; townsHead: [eyebrow: string, heading: string]; towns: [TownCopy, TownCopy, TownCopy, TownCopy];
  comparison: [heading: string, description: string];
  print: string; firstMove: string; outside: string; rain: string; townGuide: string; official: string;
  park: [eyebrow: string, heading: string, summary: string, maps: string, parking: string, alerts: string];
  note: string; english?: string;
};
export const fieldGuideCopy: Record<VisitorLanguage, FieldGuideCopy> = {
  en: {
    title: "Smokies Insider Field Guide: Towns, Maps, Trolleys & Deals",
    description: "Get your bearings in Gatlinburg, Pigeon Forge, Sevierville and Townsend. Pick an outdoor outing or rain plan and check official parking, trolley and park links.",
    hero: ["Smokies Insider Guide / Field Guide", "Get your bearings.", "Pick where to park, what to do first and what to switch to if it rains."],
    nav: "Jump to a town", parkJump: "National park", photo: ["Gregg-Cable House in Cades Cove", "NPS photo"], quickLabel: "Useful trip checks",
    quick: [["Check before you drive", "Check the latest available weather and park notices."], ["Pick your parking first", "Find your first choice and a backup."], ["Find a deal worth using", "Free stops and savings without booking a day around a coupon."]],
    townsHead: ["Four starting points", "Pick one side of town. Stay awhile."],
    towns: [
      ["Park once and stay downtown.", "Use the river when you’re ready for a break from the Parkway.", "Compare a public garage with the trolley stops on the official map before you drive downtown.", "Public parking and garages", "Visitor maps", "Free trolley routes", "Official deal listings"],
      ["Pick one main stop before you hit the Parkway.", "Put the show, ride or meal your group cares about first. Build the rest of your day on that side of town.", "Try Patriot Park for the Old Mill area; check current trolley routes and fares before relying on a ride.", "Trolley routes and fares", "Patriot Park", "Official coupons"],
      ["Give the courthouse square its own stop.", "See Dolly on foot, then follow Bruce Street for the mural. Keep outlet shopping for a different outing if that’s what your group wants.", "Check the public lot by the Bruce Street gazebo, a walk from the courthouse.", "Downtown walking guide", "Public parking by the gazebo"],
      ["Make quiet the plan, not the backup.", "Spend an hour by the Little River or go inside for mountain history. Give Cades Cove its own morning if the loop is the reason you came.", "Check the river walk’s published access directions or the Heritage Center’s visitor information before you go.", "River Walk access", "Heritage Center visitor guide"],
    ],
    comparison: ["Which town fits your next three hours?", "Compare one outdoor stop and one rainy-day stop per town. Each plan gives you parking, the main stop and a nearby place to eat."],
    print: "Print this guide", firstMove: "Start here", outside: "Outdoor plan", rain: "Rain plan", townGuide: "Read the town guide", official: "Go straight to the source",
    park: ["Beyond town", "Going into the national park?", "Save the official map before you lose signal. Check road alerts and parking-tag rules before you set out. Don’t count on a town parking pass covering a stop inside the park.", "Park maps and trails", "Parking tags and fees", "Park alerts and closures"],
    note: "Hours, fares and offers can change. Check the source before you drive or buy. This guide isn’t affiliated with the park or businesses it lists.",
  },
  es: {
    title: "Guía práctica de las Smokies: localidades, mapas y estacionamiento",
    description: "Oriéntate en Gatlinburg, Pigeon Forge, Sevierville y Townsend. Elige un paseo al aire libre o bajo techo y consulta fuentes oficiales.",
    hero: ["Smokies Insider / Guía práctica", "Encuentra tus puntos de referencia.", "Elige dónde estacionar, qué hacer primero y cómo cambiar de plan si llueve."],
    nav: "Ir a una localidad", parkJump: "Parque nacional", photo: ["Casa Gregg-Cable en Cades Cove", "Foto del NPS"], quickLabel: "Consultas útiles para el viaje",
    quick: [["Consulta antes de salir", "Revisa la previsión y los avisos disponibles del parque."], ["Elige primero dónde estacionar", "Encuentra una primera opción y una alternativa."], ["Encuentra un buen descuento", "Visitas gratuitas y ahorros sin planificar todo el día en torno a un cupón."]],
    townsHead: ["Cuatro puntos de partida", "Elige una zona y quédate un rato."],
    towns: [
      ["Estaciona una vez y quédate en el centro.", "Ve al río cuando quieras descansar del ajetreo de la Parkway.", "Compara un estacionamiento público con las paradas del tranvía en el mapa oficial antes de ir al centro.", "Estacionamientos públicos", "Mapas para visitantes", "Rutas gratuitas del tranvía", "Ofertas oficiales"],
      ["Elige una parada principal antes de tomar la Parkway.", "Empieza por el espectáculo, la atracción o la comida que más le importe al grupo. Quédate en esa zona.", "Prueba Patriot Park para visitar la zona del molino. Comprueba las rutas y tarifas actuales antes de contar con el tranvía.", "Rutas y tarifas del tranvía", "Patriot Park", "Cupones oficiales"],
      ["Dedica una parada a la plaza del juzgado.", "Visita la estatua de Dolly a pie y sigue por Bruce Street hasta el mural. Deja los outlets para otro día si el grupo quiere ir de compras.", "Consulta el estacionamiento público junto al cenador de Bruce Street, a poca distancia a pie del juzgado.", "Guía para recorrer el centro a pie", "Estacionamiento público junto al cenador"],
      ["La tranquilidad es el plan, no el sustituto.", "Pasa una hora junto al Little River o visita el museo. Si la ruta de Cades Cove es lo que te trae, resérvale una mañana.", "Consulta las indicaciones para el sendero junto al río o la información del centro patrimonial antes de salir.", "Acceso al paseo del río", "Visita al centro patrimonial"],
    ],
    comparison: ["¿Qué localidad encaja con tus próximas tres horas?", "Compara una salida al aire libre y una opción para la lluvia en cada localidad. Cada plan incluye dónde estacionar, qué visitar y dónde comer cerca."],
    print: "Imprimir la guía", firstMove: "Por dónde empezar", outside: "Plan al aire libre", rain: "Plan de lluvia", townGuide: "Guía de la localidad", official: "Consulta la fuente oficial",
    park: ["Fuera de la ciudad", "¿Vas al parque nacional?", "Descarga el mapa oficial antes de perder la señal. Consulta avisos de carreteras y las reglas del permiso de estacionamiento. No des por hecho que un pase municipal sirva dentro del parque.", "Mapas y senderos del parque", "Permisos de estacionamiento y tarifas", "Avisos y cierres del parque"],
    note: "Los horarios, tarifas y ofertas pueden cambiar. Consulta la fuente antes de viajar o comprar. Esta guía no pertenece al parque ni a las empresas que menciona.",
    english: "Algunos enlaces llevan a páginas en inglés.",
  },
  de: {
    title: "Smokies-Reiseführer: Orte, Karten und Parken",
    description: "Finde dich in Gatlinburg, Pigeon Forge, Sevierville und Townsend zurecht. Wähle einen Ausflug für Sonne oder Regen und prüfe offizielle Quellen.",
    hero: ["Smokies Insider / Reiseführer", "Finde dich zurecht.", "Wo parkst du, was machst du zuerst und wohin gehst du, wenn es regnet?"],
    nav: "Zu einem Ort springen", parkJump: "Nationalpark", photo: ["Gregg-Cable House in Cades Cove", "Foto des NPS"], quickLabel: "Praktische Infos für die Fahrt",
    quick: [["Vor dem Losfahren nachsehen", "Prüfe die verfügbaren Wetter- und Parkmeldungen."], ["Erst den Parkplatz auswählen", "Entscheide dich für einen Platz und eine Alternative."], ["Passende Angebote finden", "Kostenlose Ziele und Spartipps, ohne den Tag nach einem Gutschein auszurichten."]],
    townsHead: ["Vier Startpunkte", "Such dir einen Ort aus und bleib eine Weile."],
    towns: [
      ["Einmal parken, im Zentrum bleiben.", "Wenn es auf dem Parkway zu voll wird, geh zum Fluss.", "Vergleiche vor der Fahrt ins Zentrum öffentliche Parkhäuser und Trolley-Haltestellen auf der offiziellen Karte.", "Öffentliche Parkhäuser und Parkplätze", "Karten für Besucher", "Kostenlose Trolley-Linien", "Offizielle Angebote"],
      ["Wähle ein Hauptziel, bevor du auf den Parkway fährst.", "Beginne mit der Show, der Attraktion oder dem Essen, auf das sich die Gruppe am meisten freut. Bleib in dieser Gegend.", "Für das Viertel um die Old Mill bietet sich Patriot Park an. Prüfe Routen und Preise, bevor du mit dem Trolley planst.", "Trolley-Linien und Fahrpreise", "Patriot Park", "Offizielle Gutscheine"],
      ["Gib dem Platz am Gerichtsgebäude Zeit.", "Besuche die Dolly-Statue zu Fuß und geh über die Bruce Street zum Wandbild. Einkaufszentren passen besser in einen eigenen Ausflug.", "Schau nach dem öffentlichen Parkplatz am Pavillon in der Bruce Street, nicht weit vom Gerichtsgebäude.", "Rundgang durch die Innenstadt", "Öffentlicher Parkplatz am Pavillon"],
      ["Mach die Ruhe zum Hauptprogramm.", "Verbring eine Stunde am Little River oder geh ins Museum. Wenn Cades Cove dein Hauptziel ist, plane einen eigenen Vormittag ein.", "Prüfe vorab die Wegbeschreibung zur Flusspromenade oder die Besucherinfos des Heritage Center.", "Zugang zur Flusspromenade", "Besucherinfos zum Heritage Center"],
    ],
    comparison: ["Welcher Ort passt zu deinen nächsten drei Stunden?", "Vergleiche pro Ort ein Ziel im Freien und eines für Regen. Jeder Plan nennt einen Parkplatz, das Hauptziel und ein Lokal in der Nähe."],
    print: "Reiseführer drucken", firstMove: "Hier starten", outside: "Plan für draußen", rain: "Regenplan", townGuide: "Ortsführer lesen", official: "Direkt zur offiziellen Quelle",
    park: ["Außerhalb der Orte", "Fährst du in den Nationalpark?", "Lade die offizielle Karte herunter, bevor der Empfang ausfällt. Prüfe Straßenmeldungen und die Regeln für Parknachweise. Ein städtischer Parkschein gilt nicht automatisch im Nationalpark.", "Park- und Wanderkarten", "Parknachweise und Gebühren", "Parkmeldungen und Sperrungen"],
    note: "Öffnungszeiten, Fahrpreise und Angebote können sich ändern. Prüfe die Quelle, bevor du losfährst oder etwas kaufst. Dieser Reiseführer gehört weder zum Park noch zu den erwähnten Betrieben.",
    english: "Einige Links führen zu englischsprachigen Seiten.",
  },
  "pt-br": {
    title: "Guia prático das Smokies: cidades, mapas e estacionamentos",
    description: "Encontre seu caminho em Gatlinburg, Pigeon Forge, Sevierville e Townsend. Escolha um passeio ao ar livre ou para chuva e consulte fontes oficiais.",
    hero: ["Smokies Insider / Guia prático", "Encontre seu caminho.", "Escolha onde estacionar, o que fazer primeiro e qual plano seguir se chover."],
    nav: "Ir para uma cidade", parkJump: "Parque nacional", photo: ["Casa Gregg-Cable em Cades Cove", "Foto do NPS"], quickLabel: "Consultas úteis antes da viagem",
    quick: [["Confira antes de sair", "Veja a previsão e os avisos disponíveis do parque."], ["Escolha onde estacionar primeiro", "Veja uma primeira opção e uma alternativa."], ["Encontre uma boa oferta", "Passeios gratuitos e economia sem montar o dia em torno de um cupom."]],
    townsHead: ["Quatro pontos de partida", "Escolha uma região e fique um pouco."],
    towns: [
      ["Estacione uma vez e fique no centro.", "Vá para a beira do rio quando quiser descansar do movimento da Parkway.", "Compare os estacionamentos públicos e as paradas do trolley no mapa oficial antes de dirigir até o centro.", "Estacionamentos públicos", "Mapas para visitantes", "Linhas gratuitas do trolley", "Ofertas oficiais"],
      ["Escolha uma parada principal antes de ir à Parkway.", "Comece pelo show, atração ou refeição que o grupo mais quer. Organize o resto do dia na mesma região.", "Para conhecer a área do Old Mill, tente o Patriot Park. Confira linhas e tarifas antes de contar com o trolley.", "Linhas e tarifas do trolley", "Patriot Park", "Cupons oficiais"],
      ["Separe um tempo para a praça do fórum.", "Visite a estátua da Dolly a pé e siga pela Bruce Street até o mural. Deixe os outlets para outro passeio se o grupo quiser fazer compras.", "Confira o estacionamento público perto do coreto da Bruce Street, a uma caminhada do fórum.", "Guia para caminhar pelo centro", "Estacionamento público perto do coreto"],
      ["Faça da tranquilidade o plano principal.", "Passe uma hora junto ao Little River ou visite o centro de patrimônio. Se o objetivo for Cades Cove, reserve uma manhã só para a volta.", "Confira as instruções de acesso à caminhada junto ao rio ou as informações do Heritage Center antes de sair.", "Acesso à caminhada do rio", "Informações do Heritage Center"],
    ],
    comparison: ["Qual cidade combina com suas próximas três horas?", "Compare um passeio ao ar livre e uma opção para chuva em cada cidade. Cada plano mostra onde estacionar, o que visitar e onde comer por perto."],
    print: "Imprimir o guia", firstMove: "Comece aqui", outside: "Passeio ao ar livre", rain: "Plano para chuva", townGuide: "Guia da cidade", official: "Consulte a fonte oficial",
    park: ["Fora da cidade", "Vai para o parque nacional?", "Baixe o mapa oficial antes de perder o sinal. Confira os avisos sobre estradas e as regras de estacionamento. Não conte com um passe municipal para estacionar no parque.", "Mapas e trilhas do parque", "Permissões de estacionamento e tarifas", "Avisos e interdições do parque"],
    note: "Horários, tarifas e ofertas podem mudar. Consulte a fonte antes de sair ou comprar. Este guia não é afiliado ao parque nem aos estabelecimentos citados.",
    english: "Alguns links levam a páginas em inglês.",
  },
  fr: {
    title: "Guide pratique des Smokies : villes, cartes et stationnement",
    description: "Trouvez vos repères à Gatlinburg, Pigeon Forge, Sevierville et Townsend. Choisissez une sortie au grand air ou à l’abri et consultez les sources officielles.",
    hero: ["Smokies Insider / Guide pratique", "Trouvez vos repères.", "Choisissez où stationner, quoi faire en premier et quelle sortie garder sous le coude s’il pleut."],
    nav: "Aller à une ville", parkJump: "Parc national", photo: ["Maison Gregg-Cable à Cades Cove", "Photo du NPS"], quickLabel: "Infos utiles avant le départ",
    quick: [["Vérifiez avant de prendre la route", "Consultez la météo et les derniers avis disponibles du parc."], ["Choisissez d’abord votre parking", "Trouvez une première option et une solution de secours."], ["Trouvez un bon plan", "Des sorties gratuites et des réductions sans organiser la journée autour d’un coupon."]],
    townsHead: ["Quatre points de départ", "Choisissez un quartier et restez un moment."],
    towns: [
      ["Garez-vous une fois et restez dans le centre.", "Allez vers la rivière si vous voulez faire une pause loin de la Parkway.", "Avant de conduire jusqu’au centre, comparez les parkings publics et les arrêts de navette sur la carte officielle.", "Parkings publics", "Cartes pour les visiteurs", "Lignes gratuites de navette", "Offres officielles"],
      ["Choisissez votre activité principale avant de prendre la Parkway.", "Commencez par le spectacle, l’attraction ou le repas que votre groupe attend le plus. Restez dans ce secteur.", "Essayez Patriot Park pour le quartier de l’Old Mill. Vérifiez les lignes et les tarifs avant de compter sur la navette.", "Lignes et tarifs des navettes", "Patriot Park", "Coupons officiels"],
      ["Prévoyez un arrêt à la place du palais de justice.", "Allez voir la statue de Dolly à pied, puis suivez Bruce Street jusqu’à la fresque. Gardez les magasins d’usine pour une sortie à part.", "Consultez les infos sur le parking public près du kiosque de Bruce Street. Le palais de justice est accessible à pied.", "Circuit à pied dans le centre", "Parking public près du kiosque"],
      ["Faites du calme le programme principal.", "Passez une heure près de la Little River ou visitez le musée. Si vous êtes venu pour Cades Cove, consacrez une matinée à la boucle.", "Consultez l’accès officiel à la promenade de la rivière ou les informations du Heritage Center avant de partir.", "Accès à la promenade de la rivière", "Infos visiteurs du Heritage Center"],
    ],
    comparison: ["Quelle ville choisir pour vos trois prochaines heures ?", "Comparez une sortie au grand air et une sortie à l’abri pour chaque ville. Chaque itinéraire indique où stationner, quoi visiter et où manger à proximité."],
    print: "Imprimer le guide", firstMove: "Par où commencer", outside: "Sortie au grand air", rain: "Programme pluie", townGuide: "Guide de la ville", official: "Consultez la source officielle",
    park: ["Hors des villes", "Vous allez dans le parc national ?", "Téléchargez la carte officielle avant de perdre le réseau. Consultez les avis routiers et les règles de stationnement. Ne comptez pas sur un ticket municipal pour stationner dans le parc.", "Cartes et sentiers du parc", "Autorisations de stationnement et tarifs", "Alertes et fermetures du parc"],
    note: "Les horaires, les tarifs et les offres peuvent changer. Consultez la source avant de partir ou d’acheter. Ce guide est indépendant du parc et des établissements cités.",
    english: "Certains liens mènent à des pages en anglais.",
  },
};
