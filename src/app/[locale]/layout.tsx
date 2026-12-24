import { SiteDocument, siteMetadata } from "@/components/site-document";
import { visitorLanguages } from "@/lib/visitor-language";

export const metadata = siteMetadata;

export default async function LocalizedLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang = visitorLanguages.find(({ id }) => id === locale)?.tag ?? "en";
  return <SiteDocument lang={lang}>{children}</SiteDocument>;
}
