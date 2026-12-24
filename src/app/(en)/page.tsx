import InsiderHome from "@/components/insider-home";
import { JsonLd } from "@/components/guide";
import { visitorMetadata, visitorPageSchema, visitorSiteSchema } from "@/lib/visitor-seo";

const copy = {
  locale: "en",
  page: "home",
  title: "Find Your Next Stop in Gatlinburg and the Smokies",
  description: "Build a three-hour Smokies outing with where to park, one good stop and a nearby bite. Pick Gatlinburg, Pigeon Forge, Sevierville or Townsend and switch to a rain plan anytime.",
} as const;

export const metadata = visitorMetadata(copy);

export default function HomePage() {
  return <><JsonLd data={visitorSiteSchema()} /><JsonLd data={visitorPageSchema(copy)} /><InsiderHome /></>;
}
