import type { Metadata } from "next";
import { QuickLane } from "@/components/quick-insider";
import { CategoryPage } from "@/components/category-page";
import { PlaceList } from "@/components/place-list";
import { placesByKind } from "@/data/places";

function FullGuide() {
  return (
    <>
      <CategoryPage category="eat" embedded />
      <div className="si-width">
        <PlaceList
          title="Real restaurants you can open right now"
          intro="Verified listings with official websites and directions. Confirm hours, menus and waits with the business. No invented ratings."
          items={placesByKind("restaurant")}
        />
        <aside className="business-trust-note" aria-labelledby="distillery-planning">
          <h2 id="distillery-planning">Planning a distillery stop?</h2>
          <p>
            For visitors 21 and older, <a href="https://coalbucketwhiskey.com/">Coal Bucket Whiskey</a>,
            our independent companion guide, lists Smokies distilleries and suggested routes.
            Check hours with each distillery and plan a sober ride if you intend to sample.
          </p>
        </aside>
      </div>
    </>
  );
}

export const metadata: Metadata = {title:"Where to Eat in Gatlinburg and the Smokies",description:"Choose your town and craving for a few useful Smokies restaurant picks.",alternates:{canonical:"/eat"}};
export default async function Page({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}) {return <QuickLane lane="eat" query={await searchParams}><FullGuide/></QuickLane>;}
