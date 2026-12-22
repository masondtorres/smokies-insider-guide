import type { VisitorLanguage } from "../lib/visitor-language";

type PageCopy = [title: string, description: string, answer: string, primary: string, secondary: string, firstQuestion: string, firstAnswer: string, secondQuestion: string, secondAnswer: string];
type InterfaceCopy = [kicker: string, directions: string, city: string, parkingTitle: string, parkingBody: string, checked: string, independent: string, guide: string, next: string];

export const visitLabels: Record<VisitorLanguage, InterfaceCopy> = {
  "en": [
    "Gatlinburg visitor guide",
    "Directions",
    "City parking",
    "Park once downtown",
    "Already parked within a comfortable walk? Keep that space. Check the city’s current availability for the McMahan/Parkway garage (520 Parkway) or Aquarium garage (161 Greystone Heights Road) before driving.",
    "Official sources checked",
    "Independent guide. Confirm changing details directly with the venue.",
    "Gatlinburg field guide",
    "Continue planning"
  ],
  "es": [
    "Guía para visitar Gatlinburg",
    "Cómo llegar",
    "Estacionamiento municipal",
    "Estaciona una sola vez en el centro",
    "Si ya tienes un lugar a una distancia cómoda a pie, consérvalo. Antes de conducir, consulta la disponibilidad municipal del garaje McMahan/Parkway (520 Parkway) o Aquarium (161 Greystone Heights Road).",
    "Fuentes oficiales consultadas",
    "Guía independiente. Confirma los datos que puedan cambiar con el establecimiento.",
    "Guía práctica de Gatlinburg",
    "Sigue planeando"
  ],
  "de": [
    "Besuchstipps für Gatlinburg",
    "Route öffnen",
    "Städtische Parkhäuser",
    "Nur einmal im Zentrum parken",
    "Wenn dein Parkplatz gut zu Fuß erreichbar ist, lass das Auto stehen. Prüfe vor der Fahrt die freien Plätze der Stadt im McMahan/Parkway-Parkhaus (520 Parkway) oder im Aquarium-Parkhaus (161 Greystone Heights Road).",
    "Offizielle Quellen geprüft",
    "Unabhängiger Reiseführer. Aktuelle Angaben bitte direkt beim Anbieter prüfen.",
    "Praktischer Gatlinburg-Reiseführer",
    "Weiter planen"
  ],
  "pt-br": [
    "Guia de visita a Gatlinburg",
    "Como chegar",
    "Estacionamento municipal",
    "Estacione uma vez no centro",
    "Já tem uma vaga a uma distância confortável a pé? Deixe o carro lá. Antes de sair, consulte as vagas informadas pela prefeitura no McMahan/Parkway (520 Parkway) ou no Aquarium (161 Greystone Heights Road).",
    "Fontes oficiais consultadas",
    "Guia independente. Confirme diretamente com o estabelecimento as informações que podem mudar.",
    "Guia prático de Gatlinburg",
    "Continue planejando"
  ],
  "fr": [
    "Guide de visite de Gatlinburg",
    "Itinéraire",
    "Stationnement municipal",
    "Garez-vous une seule fois au centre-ville",
    "Si vous êtes déjà garé à une distance facile à parcourir à pied, gardez votre place. Avant de partir, consultez les places indiquées par la ville aux parkings McMahan/Parkway (520 Parkway) et Aquarium (161 Greystone Heights Road).",
    "Sources officielles consultées",
    "Guide indépendant. Confirmez les informations susceptibles de changer auprès de l’établissement.",
    "Guide pratique de Gatlinburg",
    "Poursuivre la visite"
  ]
};

const pantry: Record<VisitorLanguage, PageCopy> = {
  "en": [
    "Pancake Pantry in Gatlinburg: hours, menu and parking",
    "Plan breakfast at Pancake Pantry on the Gatlinburg Parkway: posted hours, lunch start, payment options and where to park nearby.",
    "The restaurant lists 7 a.m. to 3 p.m. daily, except Thanksgiving and Christmas. Breakfast is served until closing; lunch starts at 11:30 a.m.",
    "Official hours and address",
    "Official menu",
    "What should I know before breakfast?",
    "Pancake Pantry accepts credit cards, Apple Pay and Google Pay. If your group can’t wait, call about takeout at 865-436-4724 or pick another stop rather than circling for a closer space.",
    "What’s nearby after breakfast?",
    "The Village Shops are next door at traffic light 6. Keep this as a short downtown stop or check Anakeesta’s calendar before making it the main outing."
  ],
  "es": [
    "Pancake Pantry en Gatlinburg: horario, menú y estacionamiento",
    "Planea tu desayuno en Pancake Pantry: horario del restaurante, inicio del almuerzo, medios de pago y dónde estacionar cerca.",
    "El restaurante indica que abre de 7:00 a 15:00 todos los días, salvo el Día de Acción de Gracias y Navidad. Sirve desayunos hasta el cierre y almuerzos desde las 11:30.",
    "Horario y dirección oficiales",
    "Menú oficial",
    "¿Qué conviene saber antes de desayunar?",
    "Pancake Pantry acepta tarjetas de crédito, Apple Pay y Google Pay. Si tu grupo no puede esperar, pregunta por comida para llevar en el 865-436-4724 o elige otra parada en lugar de dar vueltas buscando un lugar más cerca.",
    "¿Qué queda cerca para después del desayuno?",
    "The Village Shops está al lado, junto al semáforo número 6. Haz una parada corta en el centro o consulta el calendario de Anakeesta antes de convertirlo en tu plan principal."
  ],
  "de": [
    "Pancake Pantry in Gatlinburg: Öffnungszeiten, Speisekarte und Parken",
    "Frühstück im Pancake Pantry in Gatlinburg planen: Öffnungszeiten, Beginn der Mittagskarte, Zahlungsarten und Parkmöglichkeiten.",
    "Das Restaurant gibt täglich 7 bis 15 Uhr an, außer an Thanksgiving und Weihnachten. Frühstück gibt es bis zum Schließen, die Mittagskarte ab 11:30 Uhr.",
    "Offizielle Öffnungszeiten und Adresse",
    "Offizielle Speisekarte",
    "Was sollte ich vor dem Frühstück wissen?",
    "Pancake Pantry akzeptiert Kreditkarten, Apple Pay und Google Pay. Wenn deine Gruppe nicht warten kann, frag unter 865-436-4724 nach Essen zum Mitnehmen oder wähle ein anderes Ziel, statt nach einem näheren Parkplatz zu suchen.",
    "Was liegt nach dem Frühstück in der Nähe?",
    "The Village Shops liegt gleich nebenan an Ampel Nr. 6. Plane einen kurzen Bummel oder schau zuerst in Anakeestas Kalender, wenn der Park dein Hauptziel sein soll."
  ],
  "pt-br": [
    "Pancake Pantry em Gatlinburg: horário, cardápio e estacionamento",
    "Planeje o café da manhã no Pancake Pantry: horário do restaurante, início do almoço, formas de pagamento e vagas próximas.",
    "O restaurante informa que abre diariamente das 7h às 15h, exceto no Dia de Ação de Graças e no Natal. Serve café da manhã até fechar e almoço a partir das 11h30.",
    "Horário e endereço oficiais",
    "Cardápio oficial",
    "O que saber antes do café da manhã?",
    "O Pancake Pantry aceita cartões de crédito, Apple Pay e Google Pay. Se o grupo não puder esperar, pergunte sobre pedidos para viagem pelo telefone 865-436-4724 ou escolha outra parada em vez de rodar atrás de uma vaga mais perto.",
    "O que fazer por perto depois do café?",
    "The Village Shops fica ao lado, perto do semáforo número 6. Faça um passeio curto pelo centro ou consulte o calendário do Anakeesta antes de tê-lo como o destino principal."
  ],
  "fr": [
    "Pancake Pantry à Gatlinburg : horaires, menu et stationnement",
    "Préparez votre petit-déjeuner au Pancake Pantry : horaires, début du service du midi, moyens de paiement et parkings à proximité.",
    "Le restaurant indique une ouverture de 7 h à 15 h tous les jours, sauf à Thanksgiving et à Noël. Le petit-déjeuner est servi jusqu’à la fermeture, et le déjeuner à partir de 11 h 30.",
    "Horaires et adresse officiels",
    "Menu officiel",
    "Que savoir avant le petit-déjeuner ?",
    "Pancake Pantry accepte les cartes de crédit, Apple Pay et Google Pay. Si votre groupe ne peut pas attendre, renseignez-vous sur les plats à emporter au 865-436-4724 ou choisissez un autre arrêt plutôt que de tourner pour trouver une place plus proche.",
    "Que faire après le petit-déjeuner ?",
    "The Village Shops est juste à côté, au feu numéro 6. Faites une courte promenade en ville ou consultez le calendrier d’Anakeesta avant d’en faire votre sortie principale."
  ]
};

const anakeesta: Record<VisitorLanguage, PageCopy> = {
  "en": [
    "What time does Anakeesta open? Gatlinburg hours and parking",
    "Check Anakeesta’s official hours for your date, confirm late ticket sales, and choose where to park near the Gatlinburg base entrance.",
    "Anakeesta’s opening and closing times vary by date. Open the park’s official hours page and select your visit date in its calendar. Check again before you leave if the weather looks uncertain.",
    "Official hours and calendar",
    "Official ticket and weather FAQ",
    "Can I buy tickets just before closing?",
    "Don’t count on it. Anakeesta says same-day sales can end early depending on the season or weather. If you’re planning to arrive late, check the day’s calendar and confirm with the park at 865-325-2400 before you drive.",
    "What if it rains?",
    "Rain alone doesn’t necessarily close Anakeesta, but mountain conditions can suspend some rides or access. If an outdoor activity is your main reason to go, check its status first and leave time for a downtown backup."
  ],
  "es": [
    "¿A qué hora abre Anakeesta? Horario y estacionamiento en Gatlinburg",
    "Consulta el horario oficial de Anakeesta para tu fecha, confirma la venta de entradas al final del día y elige dónde estacionar cerca de la entrada.",
    "Los horarios de apertura y cierre de Anakeesta cambian según la fecha. Abre la página oficial de horarios y elige tu día en el calendario. Si el tiempo es incierto, vuelve a comprobarlo antes de salir.",
    "Horario y calendario oficiales",
    "Preguntas oficiales sobre entradas y clima",
    "¿Puedo comprar entradas justo antes del cierre?",
    "No cuentes con ello. Anakeesta advierte que la venta para ese mismo día puede terminar antes según la temporada o el clima. Si vas a llegar tarde, consulta el calendario y llama al parque al 865-325-2400 antes de conducir.",
    "¿Y si llueve?",
    "La lluvia no implica necesariamente que Anakeesta cierre, pero las condiciones en la montaña pueden interrumpir algunas atracciones o el acceso. Si vas por una actividad al aire libre, confirma su estado y ten un plan alternativo en el centro."
  ],
  "de": [
    "Wann öffnet Anakeesta? Öffnungszeiten und Parken in Gatlinburg",
    "Prüfe Anakeestas offizielle Öffnungszeiten für deinen Besuchstag, den späten Ticketverkauf und Parkmöglichkeiten am Eingang.",
    "Anakeestas Öffnungs- und Schließzeiten hängen vom Datum ab. Wähle deinen Besuchstag im Kalender auf der offiziellen Seite. Wenn das Wetter unsicher ist, prüfe die Angaben vor der Abfahrt erneut.",
    "Offizielle Öffnungszeiten und Kalender",
    "Offizielle Fragen zu Tickets und Wetter",
    "Kann ich kurz vor Schluss noch Tickets kaufen?",
    "Verlass dich nicht darauf. Laut Anakeesta kann der Verkauf für denselben Tag je nach Saison oder Wetter früher enden. Wenn du spät ankommst, prüfe den Kalender und frage vor der Fahrt unter 865-325-2400 nach.",
    "Was passiert bei Regen?",
    "Regen bedeutet nicht automatisch, dass Anakeesta schließt. Die Wetterlage am Berg kann aber den Zugang oder einzelne Attraktionen unterbrechen. Wenn du vor allem wegen einer Aktivität im Freien kommst, prüfe vorher den Betrieb und plane eine Alternative im Zentrum ein."
  ],
  "pt-br": [
    "Que horas o Anakeesta abre? Horário e estacionamento em Gatlinburg",
    "Confira o horário oficial do Anakeesta para a sua data, confirme até quando há venda de ingressos e veja onde estacionar perto da entrada.",
    "O horário de abertura e fechamento do Anakeesta varia conforme a data. Abra a página oficial de horários e selecione o dia da visita no calendário. Se o tempo estiver instável, confira novamente antes de sair.",
    "Horário e calendário oficiais",
    "Perguntas oficiais sobre ingressos e clima",
    "Posso comprar ingresso pouco antes de fechar?",
    "Não conte com isso. Segundo o Anakeesta, a venda para o mesmo dia pode terminar mais cedo, dependendo da temporada ou do clima. Se for chegar tarde, consulte o calendário e confirme com o parque pelo telefone 865-325-2400 antes de sair.",
    "E se chover?",
    "A chuva por si só não significa que o Anakeesta vai fechar. As condições na montanha podem suspender o acesso ou algumas atrações. Se uma atividade ao ar livre for o motivo da visita, confira se ela está funcionando e tenha um plano alternativo no centro."
  ],
  "fr": [
    "À quelle heure ouvre Anakeesta ? Horaires et parking à Gatlinburg",
    "Vérifiez les horaires officiels d’Anakeesta pour votre date, la vente de billets en fin de journée et le stationnement près de l’entrée.",
    "Les heures d’ouverture et de fermeture d’Anakeesta varient selon la date. Ouvrez la page officielle des horaires et sélectionnez votre jour de visite dans le calendrier. En cas de météo incertaine, vérifiez de nouveau avant de partir.",
    "Horaires et calendrier officiels",
    "FAQ officielle sur les billets et la météo",
    "Puis-je acheter un billet juste avant la fermeture ?",
    "Ne comptez pas dessus. Anakeesta indique que la vente de billets pour le jour même peut s’arrêter plus tôt selon la saison ou la météo. Si vous arrivez tard, consultez le calendrier et appelez le parc au 865-325-2400 avant de prendre la route.",
    "Et s’il pleut ?",
    "La pluie n’entraîne pas forcément la fermeture d’Anakeesta, mais les conditions en montagne peuvent suspendre l’accès ou certaines attractions. Si vous venez pour une activité en plein air, vérifiez qu’elle fonctionne et prévoyez une solution de repli en ville."
  ]
};

export const visitReviewedOn = "2026-12-20";
export const visitSources = {
  "pancake-pantry-gatlinburg": {
    name: "Pancake Pantry",
    type: "Restaurant",
    street: "628 Parkway",
    primary: "https://pancakepantry.com/find-us/",
    secondary: "https://pancakepantry.com/menus/",
    extraSource: "https://pancakepantry.com/",
    copy: pantry,
  },
  anakeesta: {
    name: "Anakeesta",
    type: "TouristAttraction",
    street: "576 Parkway",
    primary: "https://anakeesta.com/hours-location-and-directions/",
    secondary: "https://anakeesta.com/faq/",
    extraSource: null,
    copy: anakeesta,
  },
} as const;

// Date-limited, venue-posted hours for the 2026 holiday period. Routes use
// hourly revalidation, so the seasonal block drops out after New Year's Day.
export const holidayHoursUntil = "2027-01-02T05:00:00.000Z";
export const holidayHoursSource = "https://anakeesta.com/events/month/2026-12/";
export const holidayHoursFaq = "https://anakeesta.com/faq/";
export const holidayHoursReviewedOn = "2026-12-22";

type HolidayHours = { heading: string; rows: [string, string][]; note: string; calendar: string; faq: string };

export const anakeestaHolidayHours: Record<VisitorLanguage, HolidayHours> = {
  en: {
    heading: "Holiday hours · 2026–27",
    rows: [["Dec. 24", "9 a.m.–6 p.m."], ["Dec. 25", "Closed"], ["Dec. 26", "9 a.m.–10 p.m."], ["Dec. 31", "9 a.m.–1 a.m. (Jan. 1)"], ["Jan. 1", "9 a.m.–9 p.m."]],
    note: "All times are local to Gatlinburg. Check the park’s calendar before leaving; weather or capacity can affect entry.",
    calendar: "Official December calendar",
    faq: "Official holiday FAQ",
  },
  es: {
    heading: "Horario de fiestas · 2026–27",
    rows: [["24 dic.", "9:00–18:00"], ["25 dic.", "Cerrado"], ["26 dic.", "9:00–22:00"], ["31 dic.", "9:00–1:00 (1 ene.)"], ["1 ene.", "9:00–21:00"]],
    note: "Todos los horarios son locales de Gatlinburg. Consulta el calendario del parque antes de salir; el clima o el aforo pueden afectar el acceso.",
    calendar: "Calendario oficial de diciembre",
    faq: "Preguntas oficiales sobre las fiestas",
  },
  de: {
    heading: "Öffnungszeiten an Feiertagen · 2026–27",
    rows: [["24. Dez.", "9–18 Uhr"], ["25. Dez.", "Geschlossen"], ["26. Dez.", "9–22 Uhr"], ["31. Dez.", "9–1 Uhr (1. Jan.)"], ["1. Jan.", "9–21 Uhr"]],
    note: "Alle Zeiten gelten in Gatlinburg. Prüfe vor der Abfahrt den Parkkalender; Wetter oder Auslastung können den Einlass beeinflussen.",
    calendar: "Offizieller Dezemberkalender",
    faq: "Offizielle Feiertags-FAQ",
  },
  "pt-br": {
    heading: "Horários de fim de ano · 2026–27",
    rows: [["24 dez.", "9h–18h"], ["25 dez.", "Fechado"], ["26 dez.", "9h–22h"], ["31 dez.", "9h–1h (1º jan.)"], ["1º jan.", "9h–21h"]],
    note: "Todos os horários são locais de Gatlinburg. Confira o calendário do parque antes de sair; o clima ou a lotação podem afetar a entrada.",
    calendar: "Calendário oficial de dezembro",
    faq: "Perguntas oficiais sobre os feriados",
  },
  fr: {
    heading: "Horaires des fêtes · 2026–27",
    rows: [["24 déc.", "9 h–18 h"], ["25 déc.", "Fermé"], ["26 déc.", "9 h–22 h"], ["31 déc.", "9 h–1 h (1ᵉʳ janv.)"], ["1ᵉʳ janv.", "9 h–21 h"]],
    note: "Toutes les heures sont celles de Gatlinburg. Consultez le calendrier du parc avant de partir ; la météo ou l’affluence peuvent limiter l’accès.",
    calendar: "Calendrier officiel de décembre",
    faq: "FAQ officielle des fêtes",
  },
};

export function holidayHoursActive(now: Date = new Date()): boolean {
  return now.getTime() < Date.parse(holidayHoursUntil);
}
