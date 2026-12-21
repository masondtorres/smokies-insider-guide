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

const dancingBear: Record<VisitorLanguage, PageCopy> = {
  "en": [
    "Dancing Bear Lodge and Bistro in Townsend: cabins, dinner and parking",
    "Decide whether to book a cabin or just dinner at Dancing Bear in Townsend. Find the two reservation links, posted bistro hours, parking and directions.",
    "Book your room and your table separately. The bistro lists dinner Tuesday through Sunday from 5 to 9 p.m. Check holiday hours before leaving.",
    "Reserve a table",
    "Check lodging availability",
    "Can I go just for dinner?",
    "Use the bistro’s dinner reservation page or call 865-336-2138. If you’re staying overnight, reserve dinner separately rather than assuming a room comes with a table.",
    "What if we’re traveling with a dog?",
    "The lodge allows pets only in designated cabins. Confirm your exact cabin and the current fee before you book."
  ],
  "es": [
    "Dancing Bear Lodge y Bistro en Townsend: cabañas, cena y estacionamiento",
    "Distingue la reserva de cabaña de la reserva para cenar. Consulta los horarios del bistró, dónde estacionar y cómo llegar.",
    "Reserva el alojamiento y la mesa por separado. El bistró anuncia cenas de martes a domingo, de 17:00 a 21:00. Confirma el horario de festivos antes de salir.",
    "Reservar una mesa",
    "Consultar disponibilidad de alojamiento",
    "¿Puedo ir solo a cenar?",
    "Usa la página de reservas del bistró o llama al 865-336-2138. Si te alojas allí, reserva la cena por separado: la habitación no te garantiza una mesa.",
    "¿Y si viajamos con un perro?",
    "El alojamiento admite mascotas únicamente en ciertas cabañas. Confirma cuál te corresponde y la tarifa vigente antes de reservar."
  ],
  "de": [
    "Dancing Bear Lodge und Bistro in Townsend: Hütten, Abendessen und Parken",
    "Hier findest du getrennte Buchungslinks für Unterkunft und Abendessen, die Öffnungszeiten des Bistros und Hinweise zur Anfahrt.",
    "Buche Unterkunft und Tisch getrennt. Das Bistro gibt Dienstag bis Sonntag von 17 bis 21 Uhr als Abendöffnungszeit an. Prüfe vor der Abfahrt die Feiertagszeiten.",
    "Tisch reservieren",
    "Freie Unterkünfte prüfen",
    "Kann ich nur zum Abendessen kommen?",
    "Nutze die Reservierungsseite des Bistros oder rufe unter 865-336-2138 an. Auch als Übernachtungsgast solltest du separat einen Tisch reservieren.",
    "Was gilt, wenn wir mit Hund reisen?",
    "Haustiere sind nur in ausgewiesenen Hütten erlaubt. Kläre vor der Buchung, welche Hütte du bekommst und welche Gebühr aktuell gilt."
  ],
  "pt-br": [
    "Dancing Bear Lodge e Bistrô em Townsend: cabanas, jantar e estacionamento",
    "Veja onde reservar uma cabana ou só uma mesa, além do horário divulgado pelo bistrô, do estacionamento e da rota.",
    "Reserve a hospedagem e a mesa separadamente. O bistrô informa que serve jantar de terça a domingo, das 17h às 21h. Confira o horário em feriados antes de sair.",
    "Reservar uma mesa",
    "Consultar disponibilidade de hospedagem",
    "Posso ir só para jantar?",
    "Use a página de reservas do bistrô ou ligue para 865-336-2138. Mesmo se for se hospedar no local, reserve o jantar à parte, sem contar com uma mesa incluída.",
    "E se estivermos viajando com um cachorro?",
    "Só algumas cabanas aceitam animais de estimação. Confirme a cabana específica e o valor da taxa antes de reservar."
  ],
  "fr": [
    "Dancing Bear Lodge et Bistro à Townsend : chalets, dîner et stationnement",
    "Retrouvez les réservations distinctes pour le chalet et le dîner, ainsi que les horaires du bistro, le stationnement et l’itinéraire.",
    "Réservez l’hébergement et la table séparément. Le bistro indique un service du mardi au dimanche, de 17 h à 21 h. Vérifiez les horaires les jours fériés avant de partir.",
    "Réserver une table",
    "Vérifier les disponibilités d’hébergement",
    "Peut-on venir uniquement dîner ?",
    "Utilisez la page de réservation du bistro ou appelez le 865-336-2138. Même si vous dormez sur place, réservez votre table séparément.",
    "Et si nous voyageons avec un chien ?",
    "Seuls certains chalets acceptent les animaux. Confirmez le chalet qui vous sera attribué et le tarif actuel avant de réserver."
  ]
};

export const townsendVisitLabels: Record<VisitorLanguage, [kicker: string, parkingLink: string, parkingTitle: string, parkingBody: string, guide: string]> = {
  "en": [
    "Townsend visitor guide",
    "Parking policy",
    "Which lot should I use?",
    "The lodge lists complimentary parking and directs overnight guests with oversized vehicles to the Bistro’s main lot. If you need a step-free route, call ahead to ask which parking spot and entrance to use.",
    "Townsend field guide"
  ],
  "es": [
    "Guía de Townsend",
    "Normas de estacionamiento",
    "¿Dónde conviene estacionar?",
    "El alojamiento indica que el estacionamiento es gratuito y dirige a los huéspedes con vehículos grandes al lote principal del bistró. Si necesitas un recorrido sin escalones, llama antes para preguntar qué entrada y plaza usar.",
    "Guía práctica de Townsend"
  ],
  "de": [
    "Besuchstipps für Townsend",
    "Parkregeln",
    "Welcher Parkplatz passt?",
    "Die Lodge nennt kostenlose Parkplätze und verweist Übernachtungsgäste mit großen Fahrzeugen auf den Hauptparkplatz des Bistros. Wenn du einen stufenlosen Zugang brauchst, frage vorher nach dem geeigneten Stellplatz und Eingang.",
    "Praktischer Townsend-Reiseführer"
  ],
  "pt-br": [
    "Guia de Townsend",
    "Política de estacionamento",
    "Qual estacionamento devo usar?",
    "A pousada informa que o estacionamento é gratuito e orienta hóspedes com veículos grandes a usarem o estacionamento principal do bistrô. Se precisar de acesso sem degraus, ligue antes para saber qual vaga e entrada usar.",
    "Guia prático de Townsend"
  ],
  "fr": [
    "Guide de visite de Townsend",
    "Règles de stationnement",
    "Quel parking choisir ?",
    "Le lodge annonce un stationnement gratuit et oriente les clients hébergés avec un véhicule hors gabarit vers le parking principal du bistro. Si vous avez besoin d’un accès sans marches, appelez avant de partir pour connaître la place et l’entrée adaptées.",
    "Guide pratique de Townsend"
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
  "dancing-bear-lodge": {
    name: "Dancing Bear Lodge",
    type: "LodgingBusiness",
    street: "7140 E. Lamar Alexander Pkwy",
    primary: "https://dancingbearlodge.com/dining/reservations/",
    secondary: "https://dancingbearlodge.com/lodging/bookings/",
    extraSource: "https://dancingbearlodge.com/contact/",
    copy: dancingBear,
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
