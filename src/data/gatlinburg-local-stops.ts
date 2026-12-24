type Language = "en" | "es";
type LocalCopy = Record<Language, string>;
type LocalStop = { name: string; destination: string; location: LocalCopy; reason: LocalCopy; source: string };

export const gatlinburgLocalReviewed = "2026-12-24";
export const craftMap = "https://greatsmokyartsandcrafts.com/community-map/";
export const craftPlan = "https://greatsmokyartsandcrafts.com/plan-your-visit/";
export const craftMembers = "https://greatsmokyartsandcrafts.com/members/";
export const trolleyOverview = "https://www.gatlinburg.com/things-to-do/trolley/";
export const trolleyPolicies = "https://www.gatlinburg.com/things-to-do/trolley/policies/";
export const cityParks = "https://www.gatlinburg.com/things-to-do/outdoor-activities/city-parks/";

export const craftStops: LocalStop[] = [
  {
    name: "Beech Branch Crafts & Art Gallery",
    destination: "Beech Branch Crafts & Art Gallery, 601 Glades Rd, Gatlinburg, TN",
    location: { en: "601 Glades Rd", es: "601 Glades Rd" },
    reason: { en: "For artwork, pottery and personalized signs.", es: "Para obras de arte, cerámica y letreros personalizados." },
    source: "https://greatsmokyartsandcrafts.com/members/beech-branch-crafts-art-gallery/",
  },
  {
    name: "Ogle Broom Shop",
    destination: "Ogle Broom Shop, 670 Glades Rd, Gatlinburg, TN",
    location: { en: "670 Glades Rd", es: "670 Glades Rd" },
    reason: { en: "For a traditional craft: handmade brooms and carved walking sticks.", es: "Para conocer un oficio tradicional: escobas hechas a mano y bastones tallados." },
    source: "https://greatsmokyartsandcrafts.com/members/ogle-broom-shop/",
  },
  {
    name: "Ownby’s Woodcrafts",
    destination: "Ownby's Woodcrafts, 704 Glades Rd, Gatlinburg, TN",
    location: { en: "704 Glades Rd", es: "704 Glades Rd" },
    reason: { en: "For wooden everyday objects, from bowls to cutting boards and toys.", es: "Para objetos cotidianos de madera, desde cuencos hasta tablas de cortar y juguetes." },
    source: "https://greatsmokyartsandcrafts.com/members/ownbys-woodcrafts/",
  },
  {
    name: "Glades Soda Fountain",
    destination: "Glades Soda Fountain, 601 Glades Rd #20, Gatlinburg, TN",
    location: { en: "601 Glades Rd, Unit 20", es: "601 Glades Rd, local 20" },
    reason: { en: "For an ice cream or milkshake break in the same Glades Road cluster.", es: "Para descansar con un helado o un batido en el mismo tramo de Glades Road." },
    source: "https://greatsmokyartsandcrafts.com/members/glades-soda-fountain/",
  },
];

export const parkStops: LocalStop[] = [
  {
    name: "Mynatt Park",
    destination: "Mynatt Park, Gatlinburg, TN",
    location: { en: "Historic Nature Trail, near downtown", es: "Historic Nature Trail, cerca del centro" },
    reason: { en: "For kids who need a break from crowds. The renovated playground includes inclusive spinning and sensory equipment and shade structures.", es: "Para niños que necesitan un descanso de las multitudes. La zona de juegos renovada incluye un juego giratorio inclusivo, elementos sensoriales y estructuras de sombra." },
    source: "https://www.gatlinburgtn.gov/article/2265432",
  },
  {
    name: "Mills Park",
    destination: "Mills Park, Gatlinburg, TN",
    location: { en: "Eastern Gatlinburg, near US 321", es: "Este de Gatlinburg, cerca de la US 321" },
    reason: { en: "For active families: walking paths, sports fields and disc golf. The site's dog park has separate areas for small and large dogs.", es: "Para familias activas: senderos, campos deportivos y disc golf. El parque canino dispone de zonas separadas para perros pequeños y grandes." },
    source: cityParks,
  },
  {
    name: "Herbert Holt Park",
    destination: "Herbert Holt Park, Gatlinburg, TN",
    location: { en: "Northern entrance to Gatlinburg", es: "Entrada norte de Gatlinburg" },
    reason: { en: "For a riverside pause or playground visit. City renovations included the accessible ramp serving the fishing pier. Check local rules before fishing; never enter fast-moving water.", es: "Para descansar junto al río o visitar la zona de juegos. Las reformas municipales incluyeron la rampa accesible del muelle de pesca. Consulta las reglas antes de pescar y nunca entres en agua de corriente rápida." },
    source: "https://www.gatlinburgtn.gov/article/1388129",
  },
];

export function localStopDirections(destination: string) {
  return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(destination);
}
