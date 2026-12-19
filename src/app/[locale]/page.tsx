import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InsiderHome from "@/components/insider-home";
import { visitorHomes } from "@/data/visitor-home";
import { homeAlternates, homeForLanguage, isVisitorLanguage, visitorLanguages } from "@/lib/visitor-language";

type LocalePage = { params: Promise<{ locale: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return visitorLanguages.filter(({ id }) => id !== "en").map(({ id }) => ({ locale: id }));
}

async function localeFor(params: LocalePage["params"]) {
  const { locale } = await params;
  if (!isVisitorLanguage(locale) || locale === "en") notFound();
  return locale;
}

export async function generateMetadata({ params }: LocalePage): Promise<Metadata> {
  const locale = await localeFor(params);
  const { title, description } = visitorHomes[locale];
  const canonical = homeForLanguage(locale);
  return { title, description, alternates: { canonical, languages: homeAlternates } };
}

export default async function LocalizedHome({ params }: LocalePage) {
  return <InsiderHome locale={await localeFor(params)} />;
}
