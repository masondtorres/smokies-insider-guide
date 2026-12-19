import type { Metadata } from "next";
import InsiderHome from "@/components/insider-home";
import { homeAlternates } from "@/lib/visitor-language";
export const metadata:Metadata={title:"Find Your Next Stop in Gatlinburg and the Smokies",description:"Get one real Smokies outing with parking, a good stop and a nearby bite. Pick Gatlinburg, Pigeon Forge, Sevierville or Townsend and switch to a rain plan anytime.",alternates:{canonical:"/",languages:homeAlternates}};
export default function HomePage() { return <InsiderHome />; }
