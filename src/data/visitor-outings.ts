import type { LocalTown, LocalWeather } from "./local-calls";
import type { TranslatedLanguage } from "@/lib/visitor-language";
type Itinerary = [title: string, intro: string, parking: string, parkingTip: string, activity: string, activityTip: string, foodTip: string, watch: string];
type Outings = Record<LocalTown, Record<LocalWeather, Itinerary>>;
export const visitorOutings: Record<TranslatedLanguage, Outings> = {
  es: {
    gatlinburg: {
      outside: ["Deja que el río te aleje del gentío.", "Empieza junto al agua, sin recorrer toda la Parkway.", "Estacionamiento del acuario", "Empieza en 161 Greystone Heights Road. Consulta la página municipal antes de hacer fila.", "Paseo junto al río en Gatlinburg", "Ve a tu ritmo. Los bancos y cenadores permiten hacer un paseo corto.", "Sirve para desayunar o almorzar. Si hay mucha fila, busca otro lugar antes de mover el auto.", "Si ya estacionaste en el centro, quédate ahí. El paseo no merece otra vuelta buscando sitio."],
      rain: ["Deja que los tiburones se queden con la tarde.", "Cambia el paseo por una visita bajo techo y come en el centro.", "Estacionamiento del acuario", "Empieza en 161 Greystone Heights Road. Consulta la página municipal antes de hacer fila.", "Acuario Ripley’s de las Smokies", "Consulta entradas y programación. Dale tiempo al acuario en vez de sumar otra atracción de pago.", "Sirve para desayunar o almorzar. Si hay mucha fila, busca otro lugar antes de mover el auto.", "Si hay fila tanto en el acuario como para desayunar, elige una. No tienes que hacer las dos."],
    },
    "pigeon-forge": {
      outside: ["Aprovecha el buen tiempo lejos de la Parkway.", "Un paseo junto al río, un molino en funcionamiento y almuerzo en la misma zona.", "Patriot Park", "Prueba el estacionamiento municipal en 186 Old Mill Avenue. Deja el auto allí para explorar el molino.", "Patriot Park y Old Mill Square", "Camina junto al río y mira qué está abierto en la plaza. Puedes cambiar de plan a pie.", "Pregunta cuánto se espera. Si decides hacer fila, usa el tiempo para recorrer la plaza.", "No añadas otra parada en la Parkway solo porque parece cerca en el mapa."],
      rain: ["Cuando llueva, pon el día patas arriba.", "Dedica el paseo a WonderWorks y guarda la salida al aire libre para otro día.", "Estacionamiento de WonderWorks", "Usa el estacionamiento frente al edificio invertido. Consulta la información oficial antes de salir.", "WonderWorks Pigeon Forge", "Consulta entradas y restricciones de las atracciones. Haz de las exhibiciones interactivas el centro de la visita.", "Para hamburguesas o menú infantil, prueba Local Goat, 2167 Parkway. Revisa el trayecto y la espera.", "Si vas a esperar en una fila, que sea para la actividad principal, no para una segunda parada."],
    },
    sevierville: {
      outside: ["Visita a Dolly antes de ir a la avenida.", "En unas pocas cuadras alrededor del juzgado ya puedes conocer algo de Sevierville.", "Estacionamiento público del centro", "Busca los letreros cerca de Bruce Street. Respeta los espacios reservados.", "Estatua de Dolly y Bruce Street", "Empieza frente al juzgado y busca el mural de la mariposa monarca cerca del cenador.", "Comparte una pizza en el antiguo teatro de Court Avenue. Comprueba el horario.", "No añadas una visita a los outlets si el grupo no quiere ir de compras."],
      rain: ["Cambia la acera por un hangar.", "Haz del museo de aviación la visita principal. Si queda tiempo, come en el centro.", "Air Museum Way", "Ve a 135 Air Museum Way, no a la terminal del aeropuerto. Sigue la señalización.", "Museo de Aviación de Tennessee", "Recorre el hangar y las salas. Consulta los horarios y la entrada antes de salir.", "Comparte una pizza en el antiguo teatro de Court Avenue. Comprueba el horario.", "El plan es ver los aviones del museo. No cuentes con una demostración de vuelo."],
    },
    townsend: {
      outside: ["Quédate junto al Little River.", "Townsend se disfruta sin prisa. No hace falta convertir el paseo en un día entero en Cades Cove.", "Acceso al paseo del río", "No hay estacionamiento exclusivo en el inicio del camino. Consulta el acceso y usa el paso peatonal inferior.", "Paseo fluvial y arboreto de Townsend", "Camina junto al río y da la vuelta cuando quieras. Omite el paseo si el tiempo o el río no lo permiten.", "Pide una hamburguesa o un pastel frito de manzana para el camino. Consulta el horario de cocina.", "No trates la ruta de Cades Cove como un añadido rápido. Resérvale una mañana."],
      rain: ["Refúgiate del agua con historias de montaña.", "El centro patrimonial es una buena opción cuando no quieres pasar la tarde bajo la lluvia.", "Estacionamiento del centro patrimonial", "Consulta el plano para ubicar el estacionamiento de visitantes en 123 Cromwell Drive.", "Centro del Patrimonio de las Grandes Montañas Humeantes", "Empieza por las galerías. Deja los edificios históricos al aire libre para cuando pare la lluvia.", "Pide una hamburguesa o un pastel frito de manzana para el camino. Consulta el horario de cocina.", "Comprueba el horario en festivos. No hace falta cruzar las Smokies para salvar la tarde."],
    },
  },
  de: {
    gatlinburg: {
      outside: ["Lass den Trubel auf der anderen Flussseite.", "Starte am Wasser, statt den ganzen Parkway abzulaufen.", "Parkhaus am Aquarium", "Versuch es an der 161 Greystone Heights Road. Prüfe die städtischen Hinweise, bevor du dich anstellst.", "Flusspromenade in Gatlinburg", "Geh in deinem Tempo. Mit Bänken und Pavillons lässt sich auch eine kurze Runde machen.", "Gut zum Frühstück oder Mittagessen. Ist die Schlange zu lang, such dir etwas anderes, ohne umzuparken.", "Du parkst schon im Zentrum? Lass das Auto stehen. Der Spaziergang ist keine weitere Parkplatzrunde wert."],
      rain: ["Überlass den Nachmittag den Haien.", "Tausche den Spaziergang gegen ein Ziel unter Dach und bleib zum Essen im Zentrum.", "Parkhaus am Aquarium", "Versuch es an der 161 Greystone Heights Road. Prüfe die städtischen Hinweise, bevor du dich anstellst.", "Ripley’s Aquarium in den Smokies", "Prüfe Eintritt und Tagesprogramm vorab. Nimm dir Zeit fürs Aquarium statt für ein zweites Ticket.", "Gut zum Frühstück oder Mittagessen. Ist die Schlange zu lang, such dir etwas anderes, ohne umzuparken.", "Sind beide Schlangen lang, entscheide dich für eine. Aquarium und Frühstück müssen nicht beide sein."],
    },
    "pigeon-forge": {
      outside: ["Verbring die schönen Stunden abseits des Parkway.", "Ein Spaziergang am Fluss, eine arbeitende Mühle und Mittagessen in derselben Gegend.", "Patriot Park", "Versuch es auf dem städtischen Parkplatz an der 186 Old Mill Avenue. Lass das Auto für die Runde stehen.", "Patriot Park und Old Mill Square", "Geh erst ans Wasser und schau dann, was am Platz geöffnet ist. Vor Ort kannst du zu Fuß umplanen.", "Frag nach der Wartezeit. Wenn du wartest, kannst du dir den Platz ansehen.", "Plane keinen zweiten Parkway-Stopp ein, bloß weil er auf der Karte nah aussieht."],
      rain: ["Wenn es schüttet, stell den Tag auf den Kopf.", "Mach WonderWorks zum Hauptziel und heb dir den Ausflug draußen für einen anderen Tag auf.", "Parkplatz von WonderWorks", "Nutze den Parkplatz vorm umgedrehten Gebäude. Prüfe die Besucherinfos vor der Fahrt.", "WonderWorks Pigeon Forge", "Prüfe die Tickets und Einschränkungen. Nimm dir Zeit für die Mitmachexponate.", "Für Burger oder ein Kindermenü: Local Goat, 2167 Parkway. Prüfe Strecke und Wartezeit.", "Wenn du dich schon anstellst, dann für das Hauptziel und nicht für einen zweiten Stopp."],
    },
    sevierville: {
      outside: ["Besuch Dolly vor der Fahrt auf die Hauptstraße.", "Rund ums Gerichtsgebäude lernst du Sevierville in wenigen Straßen kennen.", "Öffentliche Parkplätze im Ortskern", "Achte in der Nähe der Bruce Street auf die Beschilderung und vermeide reservierte Plätze.", "Dolly-Statue und Bruce Street", "Beginne am Gerichtsgebäude und halte am Pavillon nach dem Monarchfalter-Wandbild Ausschau.", "Teil dir eine Pizza im alten Theater an der Court Avenue. Schau nach den Öffnungszeiten.", "Fahr nur dann noch ins Outlet, wenn die Gruppe wirklich einkaufen will."],
      rain: ["Tausche den Gehweg gegen eine Flugzeughalle.", "Mach das Luftfahrtmuseum zum Hauptziel. Wenn Zeit bleibt, geht’s zum Essen in die Innenstadt.", "Air Museum Way", "Fahr zur 135 Air Museum Way, nicht zum Flughafenterminal. Folge den Besucherschildern.", "Tennessee Museum of Aviation", "Schau dir den Hangar und die Ausstellung an. Prüfe Öffnungszeiten und Eintritt vorab.", "Teil dir eine Pizza im alten Theater an der Court Avenue. Schau nach den Öffnungszeiten.", "Der Plan sind die Flugzeuge im Museum. Rechne nicht mit einer Flugvorführung."],
    },
    townsend: {
      outside: ["Bleib am Little River.", "Townsend ist wie gemacht für eine ruhige Stunde. Daraus muss kein ganzer Tag in Cades Cove werden.", "Zugang zur Flusspromenade", "Am Einstieg gibt es keinen eigenen Parkplatz. Nutze die Zugangsbeschreibung und die Unterführung.", "Flusspromenade und Arboretum Townsend", "Geh am Fluss entlang und kehr um, wenn es reicht. Bei ungeeignetem Wetter oder Wasserstand lass es aus.", "Hol dir einen Burger oder eine frittierte Apfeltasche für unterwegs. Prüfe die Küchenzeiten.", "Cades Cove ist kein kurzer Zusatzstopp. Plane dafür lieber einen eigenen Vormittag."],
      rain: ["Entdecke die Geschichten der Berge im Trockenen.", "Das Heritage Center passt gut, wenn du den Nachmittag nicht im Regen verbringen willst.", "Besucherparkplatz am Heritage Center", "Schau auf dem Lageplan nach den Besucherparkplätzen am 123 Cromwell Drive.", "Great Smoky Mountains Heritage Center", "Starte in den Ausstellungsräumen. Die historischen Gebäude im Freien können auf eine Regenpause warten.", "Hol dir einen Burger oder eine frittierte Apfeltasche für unterwegs. Prüfe die Küchenzeiten.", "Prüfe die Feiertagszeiten. Du musst nicht durch die ganzen Smokies fahren, um den Nachmittag zu retten."],
    },
  },
  "pt-br": {
    gatlinburg: {
      outside: ["Deixe o rio entre você e a multidão.", "Comece perto da água, sem precisar percorrer toda a Parkway.", "Estacionamento do aquário", "Comece na 161 Greystone Heights Road. Consulte a página da prefeitura antes de entrar na fila.", "Caminhada à beira do rio em Gatlinburg", "Vá no seu ritmo. Há bancos e coretos se você preferir uma caminhada curta.", "Serve café da manhã ou almoço. Se a fila estiver grande, escolha outro lugar sem tirar o carro da vaga.", "Já estacionou no centro? Fique por ali. A caminhada não vale mais uma volta procurando vaga."],
      rain: ["Deixe a tarde por conta dos tubarões.", "Troque a caminhada por uma visita coberta e coma no centro.", "Estacionamento do aquário", "Comece na 161 Greystone Heights Road. Consulte a página da prefeitura antes de entrar na fila.", "Aquário Ripley’s das Smokies", "Confira ingressos e programação. Reserve tempo para o aquário em vez de encaixar outra atração paga.", "Serve café da manhã ou almoço. Se a fila estiver grande, escolha outro lugar sem tirar o carro da vaga.", "Se houver fila no aquário e no café da manhã, escolha uma. Não é preciso fazer os dois."],
    },
    "pigeon-forge": {
      outside: ["Aproveite o bom tempo longe da Parkway.", "Caminhada no rio, moinho em funcionamento e almoço na mesma região.", "Patriot Park", "Tente o estacionamento municipal na 186 Old Mill Avenue. Deixe o carro ali para explorar a região.", "Patriot Park e Old Mill Square", "Caminhe junto ao rio e veja o que está aberto na praça. Dá para trocar de plano a pé.", "Pergunte sobre a espera. Se entrar na fila, aproveite para conhecer a praça.", "Não inclua mais uma parada na Parkway só porque parece perto no mapa."],
      rain: ["Se cair um temporal, vire o dia de cabeça para baixo.", "Faça do WonderWorks o passeio principal e deixe o programa ao ar livre para outro dia.", "Estacionamento do WonderWorks", "Use o estacionamento em frente ao prédio invertido. Confira as informações para visitantes antes de sair.", "WonderWorks Pigeon Forge", "Confira ingressos e restrições. Dê prioridade às exposições interativas.", "Para hambúrgueres ou menu infantil, experimente o Local Goat, 2167 Parkway. Confira a rota e a espera.", "Se for pegar fila, que seja para a atração principal, não para encaixar outra parada."],
    },
    sevierville: {
      outside: ["Visite Dolly antes de ir para a avenida.", "Alguns quarteirões em volta do fórum já dão uma boa ideia de Sevierville.", "Estacionamento público no centro", "Procure as placas perto da Bruce Street. Respeite as vagas reservadas.", "Estátua da Dolly e Bruce Street", "Comece no gramado do fórum e procure o mural da borboleta-monarca perto do coreto.", "Divida uma pizza no antigo teatro da Court Avenue. Confira o horário.", "Não acrescente os outlets se o grupo não quiser fazer compras."],
      rain: ["Troque a calçada por um hangar.", "Faça do museu de aviação a principal visita. Se sobrar tempo, volte ao centro para comer.", "Air Museum Way", "Vá para a 135 Air Museum Way, não para o terminal do aeroporto. Siga a sinalização.", "Museu de Aviação do Tennessee", "Veja o hangar e a galeria. Confira horários e ingressos antes de sair.", "Divida uma pizza no antigo teatro da Court Avenue. Confira o horário.", "O plano é ver os aviões no museu. Não conte com uma demonstração de voo."],
    },
    townsend: {
      outside: ["Fique um pouco junto ao Little River.", "Townsend vale uma hora sem pressa. Não é preciso transformar o passeio num dia inteiro em Cades Cove.", "Acesso à caminhada do rio", "Não há estacionamento exclusivo na entrada da trilha. Confira as instruções de acesso e use a passagem subterrânea.", "Caminhada à beira do rio e arboreto de Townsend", "Siga pelo rio e volte quando quiser. Pule a caminhada se o tempo ou o nível do rio não ajudarem.", "Peça um hambúrguer ou uma tortinha frita de maçã para a viagem. Confira o horário da cozinha.", "A volta de Cades Cove não é um desvio rápido. Reserve uma manhã só para ela."],
      rain: ["Entre para ouvir as histórias das montanhas.", "O centro de patrimônio é um bom passeio quando você não quer ficar na chuva.", "Estacionamento do centro de patrimônio", "Confira no mapa do local onde ficam as vagas para visitantes na 123 Cromwell Drive.", "Great Smoky Mountains Heritage Center", "Comece pelas galerias. Deixe os prédios históricos ao ar livre para quando a chuva der uma trégua.", "Peça um hambúrguer ou uma tortinha frita de maçã para a viagem. Confira o horário da cozinha.", "Confira o horário em feriados. Não é preciso cruzar as Smokies para salvar a tarde."],
    },
  },
};

export const outingUI = {
  en: {
    kicker: "The Local Call", heading: "Got three hours?", pitch: "Here’s how we’d spend them. Pick a town and tell us whether the sky’s cooperating.",
    town: "Pick a town", weather: "What’s the weather doing?", outside: "Head outside", outsideLabel: "Get outside", rain: "Rain plan",
    stops: ["Park here", "Do this", "Get a bite"], avoid: "Save yourself the headache",
    verify: "Check hours, prices and conditions before you head out.", newTab: "opens in a new tab",
    share: "Share this outing", copied: "Link copied.", copiedAlt: "Outing link copied.", manual: "Copy this outing link", save: "Add to My Plan", saved: "Saved - Remove",
  },
  es: {
    kicker: "El plan local", heading: "¿Tienes tres horas?", pitch: "Así las aprovecharíamos. Elige una localidad y dinos si acompaña el tiempo.",
    town: "Elige una localidad", weather: "¿Cómo está el tiempo?", outside: "Al aire libre", outsideLabel: "Al aire libre", rain: "Plan de lluvia",
    stops: ["Dónde estacionar", "Qué hacer", "Dónde comer"], avoid: "Evita complicaciones",
    verify: "Consulta horarios, precios y condiciones antes de salir.", newTab: "se abre en otra pestaña",
    share: "Comparte este paseo", copied: "Enlace copiado.", copiedAlt: "Se copió el enlace del paseo.", manual: "Copia el enlace del paseo", save: "Añadir a Mi plan", saved: "Guardado: quitar",
  },
  de: {
    kicker: "Der Ausflugstipp", heading: "Drei Stunden Zeit?", pitch: "So würden wir sie verbringen. Wähle einen Ort und sag uns, ob das Wetter mitspielt.",
    town: "Wähle einen Ort", weather: "Wie ist das Wetter?", outside: "Raus ins Freie", outsideLabel: "Draußen", rain: "Regenplan",
    stops: ["Hier parken", "Das unternehmen", "Hier etwas essen"], avoid: "Spar dir den Ärger",
    verify: "Prüfe vor der Abfahrt Öffnungszeiten, Preise und Bedingungen.", newTab: "öffnet in einem neuen Tab",
    share: "Ausflug teilen", copied: "Link kopiert.", copiedAlt: "Ausflugslink kopiert.", manual: "Diesen Ausflugslink kopieren", save: "In Mein Plan speichern", saved: "Gespeichert: entfernen",
  },
  "pt-br": {
    kicker: "A dica da região", heading: "Tem três horas?", pitch: "É assim que aproveitaríamos o tempo. Escolha uma cidade e diga se o tempo ajuda.",
    town: "Escolha uma cidade", weather: "Como está o tempo?", outside: "Ar livre", outsideLabel: "Ao ar livre", rain: "Plano para chuva",
    stops: ["Onde estacionar", "O que fazer", "Onde comer"], avoid: "Evite dor de cabeça",
    verify: "Confira horários, preços e condições antes de sair.", newTab: "abre em outra aba",
    share: "Compartilhar passeio", copied: "Link copiado.", copiedAlt: "Link do passeio copiado.", manual: "Copie o link do passeio", save: "Adicionar ao Meu plano", saved: "Salvo: remover",
  },
} as const;
