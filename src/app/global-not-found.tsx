import { SiteDocument, siteMetadata } from "@/components/site-document";
import SiteNotFound from "@/components/site-not-found";

export const metadata = { ...siteMetadata, robots: { index: false, follow: true } };

export default function GlobalNotFound() {
  return <SiteDocument lang="en"><SiteNotFound /></SiteDocument>;
}
