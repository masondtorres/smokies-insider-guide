import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FieldGuide } from "@/components/field-guide";
import { fieldGuideCopy } from "@/data/localized-field-guide";
import { isVisitorLanguage, visitorLanguages } from "@/lib/visitor-language";
import { JsonLd } from "@/components/guide";
import { visitorMetadata, visitorPageSchema } from "@/lib/visitor-seo";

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
  return visitorMetadata({ locale, page: "field-guide", ...fieldGuideCopy[locale] });
}

export default async function LocalizedFieldGuide({ params }: LocalePage) {
  const locale = await localeFor(params);
  return <><JsonLd data={visitorPageSchema({ locale, page: "field-guide", ...fieldGuideCopy[locale] })} /><FieldGuide locale={locale} /></>;
}
