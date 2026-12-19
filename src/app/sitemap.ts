import type { MetadataRoute } from "next";
import { places } from "@/data/places";
import { fieldGuideAlternates, homeAlternates } from "@/lib/visitor-language";
import { indexableRoutes, siteUrl } from "@/lib/site-routes";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = indexableRoutes.map((route) => ({
    url: `${siteUrl}${route === "/" ? "" : route}`,
  }));

  const placeRoutes: MetadataRoute.Sitemap = places.map((place) => ({
    url: `${siteUrl}/places/${place.slug}`,
    lastModified: place.lastVerified,
  }));

  const translatedRoutes = [...new Set([...Object.values(homeAlternates), ...Object.values(fieldGuideAlternates)])]
    .filter((path) => path !== "/" && path !== "/field-guide").map((path) => ({
    url: `${siteUrl}${path}`,
  }));
  return [...staticRoutes, ...translatedRoutes, ...placeRoutes];
}
