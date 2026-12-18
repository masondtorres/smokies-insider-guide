import type { Metadata } from "next";
import { QuickLane } from "@/components/quick-insider";
import { CategoryPage } from "@/components/category-page";
import { PlaceList } from "@/components/place-list";
import { placesByKind } from "@/data/places";

function FullGuide() {
  return (
    <>
      <CategoryPage category="do" embedded />
      <div className="si-width">
        <PlaceList
          title="Verified attractions with working links"
          intro="Buy tickets and check hours only on official attraction sites."
          items={placesByKind("attraction")}
        />
      </div>
    </>
  );
}

export const metadata: Metadata = {title:"Smokies Shows and Mountain Coasters",description:"Find a show or coaster that fits your group in Gatlinburg or Pigeon Forge.",alternates:{canonical:"/do"}};
export default async function Page({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}) {return <QuickLane lane="do" query={await searchParams}><FullGuide/></QuickLane>;}
