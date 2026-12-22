import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PlaceVisit, placeVisitMetadata } from "@/components/place-visit";
import { isPlaceVisitSlug, isVisitorLanguage, placeVisitSlugs, visitorLanguages } from "@/lib/visitor-language";

type Page = { params: Promise<{ locale: string; slug: string }> };
export const dynamicParams = false;

export const revalidate = 3600;

export function generateStaticParams() {
  return visitorLanguages.filter(({ id }) => id !== "en").flatMap(({ id }) =>
    placeVisitSlugs.map((slug) => ({ locale: id, slug })));
}

async function validParams(params: Page["params"]) {
  const { locale, slug } = await params;
  if (locale === "en" || !isVisitorLanguage(locale) || !isPlaceVisitSlug(slug)) notFound();
  return { locale, slug };
}

export async function generateMetadata({ params }: Page): Promise<Metadata> {
  return placeVisitMetadata(await validParams(params));
}

export default async function LocalizedPlaceVisit({ params }: Page) {
  return <PlaceVisit {...await validParams(params)} />;
}
