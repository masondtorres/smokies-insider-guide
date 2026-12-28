// Dated source checks: 2026-12-28. All dates are local to East Tennessee.
export const eventReviewedOn = "2026-12-28";
export type EventLanguage = "en" | "es";
type Text = Record<EventLanguage, string>;

type VisitorEvent = {
  id: string;
  title: Text;
  date: Text;
  end: string;
  body: Text;
  href: string;
  source: string;
};

export const visitorEvents: VisitorEvent[] = [
  {
    id: "island-noon",
    title: { en: "The Island: New Year at noon", es: "The Island: Año Nuevo al mediodía" },
    date: { en: "Dec 31, 2026 · Pigeon Forge", es: "31 dic 2026 · Pigeon Forge" },
    end: "2026-12-31T13:00:00-05:00",
    body: {
      en: "For families with little ones: children's activities in the morning, a noon countdown and a parade around the fountain. No midnight bedtime needed. Allow time for holiday traffic.",
      es: "Para familias con niños pequeños: actividades por la mañana, cuenta regresiva al mediodía y desfile alrededor de la fuente. No hace falta trasnochar. Reserva tiempo para el tráfico festivo.",
    },
    href: "https://islandinpigeonforge.com/blog/celebrate-noon-year-s-eve-new-year-s-eve-at-the-island",
    source: "The Island",
  },
  {
    id: "gatlinburg-nye",
    title: { en: "Gatlinburg: downtown ball drop", es: "Gatlinburg: descenso de la bola en el centro" },
    date: { en: "Dec 31, 2026 · From 10 p.m. ET", es: "31 dic 2026 · Desde las 10 p. m. ET" },
    end: "2027-01-01T01:00:00-05:00",
    body: {
      en: "Choose this if you want to spend the evening on foot downtown. The celebration centers on the Space Needle area, with music and a midnight countdown. Plan where to park before leaving.",
      es: "Elige esta opción si quieres pasar la noche a pie en el centro. La celebración se concentra cerca de la Space Needle, con música y cuenta regresiva a medianoche. Decide dónde estacionar antes de salir.",
    },
    href: "https://www.gatlinburg.com/event/gatlinburg-new-year%E2%80%99s-eve-celebration-and-ball-drop/19/",
    source: "Gatlinburg Convention & Visitors Bureau",
  },
  {
    id: "island-midnight",
    title: { en: "The Island: midnight fireworks", es: "The Island: fuegos artificiales a medianoche" },
    date: { en: "Dec 31, 2026 · Pigeon Forge", es: "31 dic 2026 · Pigeon Forge" },
    end: "2027-01-01T01:00:00-05:00",
    body: {
      en: "Stay in Pigeon Forge for the evening concert and midnight fireworks. Both this and the Gatlinburg celebration run outdoors; choose one town rather than racing between them.",
      es: "Quédate en Pigeon Forge para el concierto nocturno y los fuegos artificiales de medianoche. Esta celebración y la de Gatlinburg son al aire libre; elige un solo pueblo en vez de apresurarte entre ambos.",
    },
    href: "https://islandinpigeonforge.com/events/new-years-eve",
    source: "The Island",
  },
  {
    id: "wilderness-wildlife-week-2027",
    title: { en: "Wilderness Wildlife Week", es: "Semana de la vida silvestre (Wilderness Wildlife Week)" },
    date: { en: "Jan 4–7, 2027 · Pigeon Forge", es: "4–7 ene 2027 · Pigeon Forge" },
    end: "2027-01-08T00:00:00-05:00",
    body: {
      en: "A free winter outing for curious kids and adults: wildlife talks, demonstrations and guided hikes. Go to the LeConte Event Center, 2986 Teaster Lane, not the host hotel. Some activities require advance registration; check the program and hike difficulty before choosing.",
      es: "Una salida gratuita de invierno para niños y adultos curiosos: charlas sobre fauna, demostraciones y caminatas guiadas. Ve al LeConte Event Center, 2986 Teaster Lane, no al hotel anfitrión. Algunas actividades requieren inscripción previa; consulta el programa y la dificultad de las caminatas antes de elegir.",
    },
    href: "https://www.mypigeonforge.com/event/wilderness-wildlife-week/",
    source: "Pigeon Forge Department of Tourism",
  },
  {
    id: "pigeon-winterfest",
    title: { en: "Pigeon Forge Winterfest lights", es: "Luces de Winterfest en Pigeon Forge" },
    date: { en: "Through Jan 31, 2027", es: "Hasta el 31 ene 2027" },
    end: "2027-02-01T00:00:00-05:00",
    body: {
      en: "Walk the Riverwalk lights from the city parking lot at 2936 Teaster Lane toward Old Mill Avenue, or choose the driving tour for a low-walking evening. Both route maps are on the tourism department page.",
      es: "Recorre a pie las luces de Riverwalk desde el estacionamiento municipal de 2936 Teaster Lane hacia Old Mill Avenue, o sigue la ruta en coche si prefieres caminar menos. Ambos mapas están en la página de turismo.",
    },
    href: "https://www.mypigeonforge.com/event/winterfest/",
    source: "Pigeon Forge Department of Tourism",
  },
  {
    id: "sevierville-winterfest",
    title: { en: "Sevierville Winterfest", es: "Winterfest en Sevierville" },
    date: { en: "Through Feb 15, 2027", es: "Hasta el 15 feb 2027" },
    end: "2027-02-16T00:00:00-05:00",
    body: {
      en: "Use the town's seasonal guide for light displays along its part of the Parkway. Individual attractions finish on different dates; do not assume a Christmas event is still running in February.",
      es: "Consulta la guía de temporada del pueblo para ver las luces de su tramo de Parkway. Las atracciones terminan en fechas distintas; no presupongas que un evento navideño sigue activo en febrero.",
    },
    href: "https://visitsevierville.com/winterfest/",
    source: "Visit Sevierville",
  },
];

export function upcomingVisitorEvents(now = new Date()) {
  return visitorEvents.filter((event) => now.getTime() < Date.parse(event.end));
}

export const eventCalendars = [
  {
    name: { en: "Gatlinburg", es: "Gatlinburg" },
    body: { en: "Parades, festivals and city celebrations.", es: "Desfiles, festivales y celebraciones municipales." },
    href: "https://www.gatlinburg.com/events/",
  },
  {
    name: { en: "Pigeon Forge", es: "Pigeon Forge" },
    body: { en: "Shows, car events and family outings.", es: "Espectáculos, eventos de autos y actividades familiares." },
    href: "https://www.mypigeonforge.com/events/",
  },
  {
    name: { en: "Sevierville", es: "Sevierville" },
    body: { en: "Local festivals, markets and seasonal celebrations.", es: "Festivales, mercados y celebraciones de temporada." },
    href: "https://visitsevierville.com/EventsCalendar.aspx",
  },
  {
    name: { en: "National park", es: "Parque nacional" },
    body: { en: "Ranger-led programs and scheduled public activities. Offerings are limited outside summer and fall.", es: "Programas con guardaparques y actividades programadas. Hay menos opciones fuera del verano y el otoño." },
    href: "https://www.nps.gov/grsm/planyourvisit/calendar.htm",
  },
];
