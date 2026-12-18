import { CategoryPage } from "@/components/category-page";
import { PlaceList } from "@/components/place-list";
import { placesByKind } from "@/data/places";

export default function Page() {
  return (
    <>
      <CategoryPage category="eat" />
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
