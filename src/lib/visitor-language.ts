import { blogPageOfPath, blogPath } from "./blog-routes";

export const visitorLanguages = [
  { id: "en", tag: "en", label: "EN", name: "English" },
  { id: "es", tag: "es", label: "ES", name: "Español" },
  { id: "de", tag: "de", label: "DE", name: "Deutsch" },
  { id: "pt-br", tag: "pt-BR", label: "PT-BR", name: "Português (Brasil)" },
  { id: "fr", tag: "fr", label: "FR", name: "Français" },
] as const;

export type VisitorLanguage = typeof visitorLanguages[number]["id"];
export type TranslatedLanguage = Exclude<VisitorLanguage, "en">;
export const languagePreferenceKey = "smokies-insider-language-v1";
export const languageChangeEvent = "smokies-insider-language-change";

export function isVisitorLanguage(value: string | null | undefined): value is VisitorLanguage {
  return visitorLanguages.some(({ id }) => value === id);
}

export function languageOfPath(pathname: string): VisitorLanguage | null {
  const blog = blogPageOfPath(pathname);
  if (blog) return blog.locale;
  const route = pathname.replace(/^\//, "").replace(/\/$/, "");
  if (route === "" || route === "field-guide" || route === "events" || route === "today") return "en";
  if (route === "es/events" || route === "es/today") return "es";
  const place = placeVisitOfPath(pathname);
  if (place) return place.locale;
  const [locale, page, ...rest] = route.split("/");
  return !rest.length && (!page || page === "field-guide") && locale !== "en" && isVisitorLanguage(locale) ? locale : null;
}

export function homeForLanguage(language: VisitorLanguage) {
  return language === "en" ? "/" : `/${language}`;
}

export function fieldGuideForLanguage(language: VisitorLanguage) {
  return language === "en" ? "/field-guide" : `/${language}/field-guide`;
}

export function languageLink(language: VisitorLanguage, pathname: string, search: string, hash: string) {
  const active = languageOfPath(pathname);
  const blog = blogPageOfPath(pathname);
  if (blog) return language === "en" || language === "es" ? blogPath(language, blog.page) + search + hash : homeForLanguage(language);
  const place = placeVisitOfPath(pathname);
  if (place) return placeVisitPath(language, place.slug) + search + hash;
  if (pathname.replace(/\/$/, "") === "/events" || pathname.replace(/\/$/, "") === "/es/events") {
    return (language === "es" ? "/es/events" : language === "en" ? "/events" : homeForLanguage(language)) + (language === "en" || language === "es" ? search + hash : "");
  }
  if (pathname.replace(/\/$/, "") === "/today" || pathname.replace(/\/$/, "") === "/es/today") {
    return (language === "es" ? "/es/today" : language === "en" ? "/today" : homeForLanguage(language)) + (language === "en" || language === "es" ? search + hash : "");
  }
  const isGuide = active !== null && pathname.replace(/\/$/, "").endsWith("/field-guide");
  const target = isGuide ? fieldGuideForLanguage(language) : homeForLanguage(language);
  return target + (active ? search + hash : "");
}

export const todayAlternates = { en: "/today", es: "/es/today", "x-default": "/today" };

export const homeAlternates = { en: "/", es: "/es", de: "/de", "pt-BR": "/pt-br", fr: "/fr", "x-default": "/" };

export const fieldGuideAlternates = Object.fromEntries([
  ...visitorLanguages.map(({ id, tag }) => [tag, fieldGuideForLanguage(id)]),
  ["x-default", "/field-guide"],
]);

export const placeVisitSlugs = ["pancake-pantry-gatlinburg", "anakeesta"] as const;
export type PlaceVisitSlug = typeof placeVisitSlugs[number];

export function isPlaceVisitSlug(slug: string): slug is PlaceVisitSlug {
  return placeVisitSlugs.some((candidate) => candidate === slug);
}

export function placeVisitPath(locale: VisitorLanguage, slug: PlaceVisitSlug) {
  return (locale === "en" ? "" : "/" + locale) + "/places/" + slug;
}

export function placeVisitAlternates(slug: PlaceVisitSlug) {
  return Object.fromEntries([
    ...visitorLanguages.map(({ id, tag }) => [tag, placeVisitPath(id, slug)]),
    ["x-default", placeVisitPath("en", slug)],
  ]);
}

export function placeVisitOfPath(pathname: string): { locale: VisitorLanguage; slug: PlaceVisitSlug } | null {
  const parts = pathname.replace(/^\//, "").replace(/\/$/, "").split("/");
  const [locale, section, slug] = parts.length === 2 ? ["en", ...parts] : parts;
  if ((parts.length !== 2 && parts.length !== 3) || section !== "places" || !slug || !isPlaceVisitSlug(slug)) return null;
  return isVisitorLanguage(locale) && !(parts.length === 3 && locale === "en") ? { locale, slug } : null;
}
