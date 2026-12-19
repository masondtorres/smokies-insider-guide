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
  const value = pathname.replace(/^\//, "").replace(/\/$/, "");
  return value === "" ? "en" : value !== "en" && isVisitorLanguage(value) ? value : null;
}

export function homeForLanguage(language: VisitorLanguage) {
  return language === "en" ? "/" : `/${language}`;
}

export function languageLink(language: VisitorLanguage, pathname: string, search: string, hash: string) {
  return homeForLanguage(language) + (languageOfPath(pathname) ? search + hash : "");
}

export const homeAlternates = { en: "/", es: "/es", de: "/de", "pt-BR": "/pt-br", fr: "/fr", "x-default": "/" };
