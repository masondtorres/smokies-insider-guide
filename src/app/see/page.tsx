import type { Metadata } from "next";
import { QuickLane } from "@/components/quick-insider";
import { CategoryPage } from "@/components/category-page";
function FullGuide() { return <CategoryPage category="see" embedded />; }

export const metadata: Metadata = {title:"What to See in Gatlinburg and the Smokies",description:"Find easy sightseeing stops in the Smokies, from a river walk to Cades Cove.",alternates:{canonical:"/see"}};
export default async function Page({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}) {return <QuickLane lane="see" query={await searchParams}><FullGuide/></QuickLane>;}
