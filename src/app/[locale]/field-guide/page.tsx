import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FieldGuide } from "@/components/field-guide";
import { fieldGuideCopy } from "@/data/localized-field-guide";
import { fieldGuideAlternates, fieldGuideForLanguage, isVisitorLanguage, visitorLanguages } from "@/lib/visitor-language";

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
  const { title, description } = fieldGuideCopy[locale];
  return { title, description, alternates: { canonical: fieldGuideForLanguage(locale), languages: fieldGuideAlternates } };
}

export default async function LocalizedFieldGuide({ params }: LocalePage) {
  return <FieldGuide locale={await localeFor(params)} />;
}
