export type BlogLocale = "en" | "es";
export const blogPages = ["index", "metcalf-bottoms"] as const;
export type BlogPage = typeof blogPages[number];
export const blogReviewedOn = "2026-12-26";

export function blogPath(locale: BlogLocale, page: BlogPage) {
  const root = locale === "es" ? "/es/blog" : "/blog";
  return page === "index" ? root : root + "/" + page;
}

export function blogAlternates(page: BlogPage) {
  return { en: blogPath("en", page), es: blogPath("es", page), "x-default": blogPath("en", page) };
}

export function blogPageOfPath(pathname: string): { locale: BlogLocale; page: BlogPage } | null {
  const normalized = pathname.replace(/\/$/, "");
  for (const locale of ["en", "es"] as const) {
    for (const page of blogPages) {
      if (normalized === blogPath(locale, page)) return { locale, page };
    }
  }
  return null;
}
