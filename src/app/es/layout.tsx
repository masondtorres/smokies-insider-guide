import { SiteDocument, siteMetadata } from "@/components/site-document";

export const metadata = siteMetadata;

export default function SpanishLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument lang="es">{children}</SiteDocument>;
}
