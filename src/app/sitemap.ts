import type { MetadataRoute } from "next";
import { places } from "@/data/places";
import { visitReviewedOn } from "@/data/place-visits";
import { fieldGuideAlternates, homeAlternates, isPlaceVisitSlug, placeVisitAlternates, placeVisitPath, placeVisitSlugs, visitorLanguages } from "@/lib/visitor-language";
import { indexableRoutes, siteUrl } from "@/lib/site-routes";
import { blogAlternates, blogPageOfPath, blogPages, blogPath, blogReviewedOn, type BlogPage } from "@/lib/blog-routes";

const blogUrls = (page: BlogPage) => Object.fromEntries(Object.entries(blogAlternates(page)).map(([lang, path]) => [lang, siteUrl + path]));

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = indexableRoutes.map((route) => {
    const blog = blogPageOfPath(route);
    return {
      url: `${siteUrl}${route === "/" ? "" : route}`,
      ...(blog ? { lastModified: blogReviewedOn, alternates: { languages: blogUrls(blog.page) } } : {}),
      ...(route === "/today" ? { alternates: { languages: { en: siteUrl + "/today", es: siteUrl + "/es/today", "x-default": siteUrl + "/today" } } } : {}),
      ...(route === "/events" ? { alternates: { languages: { en: siteUrl + "/events", es: siteUrl + "/es/events", "x-default": siteUrl + "/events" } } } : {}),
    };
  });

  const placeRoutes: MetadataRoute.Sitemap = places.map((place) => ({
    url: `${siteUrl}/places/${place.slug}`,
    lastModified: isPlaceVisitSlug(place.slug) ? visitReviewedOn : place.lastVerified,
    ...(isPlaceVisitSlug(place.slug) ? { alternates: { languages: Object.fromEntries(Object.entries(placeVisitAlternates(place.slug)).map(([lang, path]) => [lang, siteUrl + path])) } } : {}),
  }));

  const translatedRoutes = [...new Set([...Object.values(homeAlternates), ...Object.values(fieldGuideAlternates)])]
    .filter((path) => path !== "/" && path !== "/field-guide").map((path) => ({
    url: `${siteUrl}${path}`,
  }));
  const translatedVisits = placeVisitSlugs.flatMap((slug) => {
    const languages = Object.fromEntries(Object.entries(placeVisitAlternates(slug)).map(([lang, path]) => [lang, siteUrl + path]));
    return visitorLanguages.filter(({ id }) => id !== "en").map(({ id }) => ({
      url: siteUrl + placeVisitPath(id, slug), lastModified: visitReviewedOn, alternates: { languages },
    }));
  });
  const translatedBlogRoutes = blogPages.map((page) => ({
    url: siteUrl + blogPath("es", page), lastModified: blogReviewedOn, alternates: { languages: blogUrls(page) },
  }));
  return [...staticRoutes, ...translatedRoutes, ...placeRoutes, ...translatedVisits, ...translatedBlogRoutes, { url: siteUrl + "/es/today", alternates: { languages: { en: siteUrl + "/today", es: siteUrl + "/es/today", "x-default": siteUrl + "/today" } } }, { url: siteUrl + "/es/events", alternates: { languages: { en: siteUrl + "/events", es: siteUrl + "/es/events", "x-default": siteUrl + "/events" } } }];
}
