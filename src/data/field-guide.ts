export const trailheads = [
  { id: "gatlinburg", name: "Gatlinburg", mood: "Park once and stay downtown.", tip: "Start with a garage instead of searching the Parkway for a spot. Use the river when you’re ready for a break from the strip.", links: [
    { label: "Public parking and garages", href: "https://www.gatlinburg.com/plan/parking/" },
    { label: "Visitor maps", href: "https://www.gatlinburg.com/plan/maps/" },
    { label: "Free trolley routes", href: "https://www.gatlinburg.com/things-to-do/trolley/" },
    { label: "Official deal listings", href: "https://www.gatlinburg.com/deals/" },
  ] },
  { id: "pigeon-forge", name: "Pigeon Forge", mood: "Pick an anchor before you hit the Parkway.", tip: "Put the show, ride or meal your group cares about first. Build the rest of the day on that side of town.", links: [
    { label: "Trolley routes and fares", href: "https://www.mypigeonforge.com/planning/getting-around/mass-transit-trolley/" },
    { label: "Patriot Park", href: "https://www.mypigeonforge.com/business/patriot-park/" },
    { label: "Official coupons", href: "https://www.mypigeonforge.com/coupons/" },
  ] },
  { id: "sevierville", name: "Sevierville", mood: "Give the courthouse square its own stop.", tip: "See Dolly on foot, then follow Bruce Street for the mural. If everyone wants a shopping day instead, don’t try to make one stop do both jobs.", links: [
    { label: "Downtown walking guide", href: "https://visitsevierville.com/Explore-new-downtown-Sevierville.aspx" },
    { label: "Public parking by the gazebo", href: "https://www.seviervilletn.org/573/Downtown-Gazebo" },
  ] },
  { id: "townsend", name: "Townsend", mood: "Make quiet the plan, not the backup.", tip: "Spend an hour by the Little River or go inside for mountain history. Give Cades Cove its own morning if the loop is the reason you came.", links: [
    { label: "River Walk access", href: "https://exploretownsend.com/townsend-business-directory/townsend-river-walk-arboretum/" },
    { label: "Heritage Center visitor guide", href: "https://gsmheritagecenter.org/plan-your-visit" },
  ] },
] as const;

export const nationalParkLinks = [
  { label: "Park maps and trails", href: "https://www.nps.gov/grsm/planyourvisit/maps.htm" },
  { label: "Parking tags and fees", href: "https://www.nps.gov/grsm/planyourvisit/fees.htm" },
  { label: "Park alerts and closures", href: "https://www.nps.gov/grsm/planyourvisit/conditions.htm" },
] as const;
