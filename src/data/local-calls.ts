import type { GuideCard } from "./cards";

export const localTowns = [
  { id: "gatlinburg", name: "Gatlinburg" },
  { id: "pigeon-forge", name: "Pigeon Forge" },
  { id: "sevierville", name: "Sevierville" },
  { id: "townsend", name: "Townsend" },
] as const;

export type LocalTown = typeof localTowns[number]["id"];
export type LocalWeather = "outside" | "rain";

type Stop = { title: string; note: string; href: string; parkingAddress?: string };
type LocalCall = {
  title: string;
  takeaway: string;
  park: Stop;
  do: Stop;
  eat: Stop;
  watch: string;
  paid: boolean;
};

const gatGarage = {
  title: "Aquarium Parking Garage",
  note: "Start at 161 Greystone Heights Road. Check the city’s garage page before you join the line.",
  href: "https://www.gatlinburgtn.gov/",
  parkingAddress: "161 Greystone Heights Road, Gatlinburg, TN 37738",
};
const pancakes = {
  title: "Pancake Pantry",
  note: "Good for breakfast or lunch. If the line would eat up your outing, pick another spot before you move the car.",
  href: "https://pancakepantry.com/menus/",
};
const pines = {
  title: "The Pines Downtown",
  note: "Split a pizza at the old theater on Court Avenue. Check opening hours, especially if you’re early.",
  href: "https://thepinesdowntown.com/",
};
const apple = {
  title: "Apple Valley Café",
  note: "Come for a burger or get a fried apple pie for the road. Check kitchen hours first.",
  href: "https://applevalleystores.com/cafe/",
};

export const localCalls: Record<LocalTown, Record<LocalWeather, LocalCall>> = {
  gatlinburg: {
    outside: {
      title: "Put the river between you and the crowd.",
      takeaway: "Start with the water, not a marching order for the whole Parkway.",
      park: gatGarage,
      do: { title: "Gatlinburg River Walk", note: "Take the riverside path at your own pace. The benches and gazebos make it easy to call it a short walk.", href: "https://www.gatlinburg.com/plan/guides-and-itineraries/walk-around-gatlinburg/" },
      eat: pancakes,
      watch: "Already parked downtown? Keep that spot. The river walk isn’t worth another lap looking for parking.",
      paid: false,
    },
    rain: {
      title: "Let the sharks have the afternoon.",
      takeaway: "Trade the river walk for one indoor stop. Stay downtown for food.",
      park: gatGarage,
      do: { title: "Ripley’s Aquarium of the Smokies", note: "Check admission and the daily schedule before you go. Give the aquarium the time instead of squeezing in another ticket.", href: "https://www.ripleys.com/attractions/ripleys-aquarium-of-the-smokies" },
      eat: pancakes,
      watch: "If the aquarium and breakfast both have long lines, pick one to wait for. They don’t both have to happen.",
      paid: true,
    },
  },
  "pigeon-forge": {
    outside: {
      title: "Spend the good hours off the Parkway.",
      takeaway: "A river lap, a working mill and lunch on the same block beat three parking lots.",
      park: { title: "Patriot Park", note: "Try the city lot at 186 Old Mill Avenue. Leave the car there while you explore the Old Mill area.", href: "https://www.mypigeonforge.com/planning/getting-around/", parkingAddress: "186 Old Mill Avenue, Pigeon Forge, TN 37863" },
      do: { title: "Patriot Park and Old Mill Square", note: "Walk by the river, then see what’s open in the square. The mill shops are close enough to change plans on foot.", href: "https://www.old-mill.com/visit" },
      eat: { title: "The Old Mill Restaurant", note: "Ask about the wait before you commit. If you get in the queue, use the time to look around the square.", href: "https://www.old-mill.com/the-old-mill-restaurant" },
      watch: "Don’t bolt on a second Parkway stop just because it looks close on the map.",
      paid: false,
    },
    rain: {
      title: "When it pours, go upside down.",
      takeaway: "Make WonderWorks the outing. Save the outdoor stop for another day.",
      park: { title: "WonderWorks lot", note: "Use the lot in front of the upside-down building. Check the operator’s visitor information before driving over.", href: "https://www.wonderworksonline.com/pigeon-forge/location-info/", parkingAddress: "100 Music Road, Pigeon Forge, TN 37863" },
      do: { title: "WonderWorks Pigeon Forge", note: "Check tickets and any ride restrictions. Let the hands-on exhibits be the main event.", href: "https://www.wonderworksonline.com/pigeon-forge/" },
      eat: { title: "Local Goat", note: "For burgers or a kids’ menu, try Local Goat at 2167 Parkway. Check the route and wait before moving the car.", href: "https://www.local-goat.com/menus/lunch" },
      watch: "If you’re going to wait in a line, make it for the activity everyone came to do, not for a second stop.",
      paid: true,
    },
  },
  sevierville: {
    outside: {
      title: "Go see Dolly before the strip.",
      takeaway: "You can get a good sense of Sevierville in a few blocks around the courthouse.",
      park: { title: "Downtown municipal parking", note: "Look for signed public parking off Bruce Street. Leave courthouse and business-only spaces for their intended use.", href: "https://www.seviervilletn.org/291/Pavilion-Gazebo" },
      do: { title: "Dolly’s statue and Bruce Street", note: "Start at the courthouse lawn. Look for the monarch mural near the gazebo on Bruce Street before you head for a bite.", href: "https://visitsevierville.com/Dolly-Partons-Downtown-Sevierville.aspx" },
      eat: pines,
      watch: "Don’t tack an outlet run onto this plan unless shopping is what your group actually wants.",
      paid: false,
    },
    rain: {
      title: "Swap the sidewalk for an aircraft hangar.",
      takeaway: "Make the aviation museum your one indoor stop, then come back downtown for a bite if there’s time.",
      park: { title: "Air Museum Way", note: "Go to the museum at 135 Air Museum Way, not the airport terminal. Follow the posted visitor signs.", href: "https://tnairmuseum.com/directions/", parkingAddress: "135 Air Museum Way, Sevierville, TN 37862" },
      do: { title: "Tennessee Museum of Aviation", note: "Give the aircraft hangar and exhibit gallery the time. Check the museum’s hours and admission before leaving.", href: "https://www.tnairmuseum.com/hours-and-admission/" },
      eat: pines,
      watch: "Seeing aircraft in the museum is the plan. A flight demonstration isn’t something to count on.",
      paid: true,
    },
  },
  townsend: {
    outside: {
      title: "Stay by the Little River.",
      takeaway: "Townsend does a slow hour well. You don’t need to make a whole Cades Cove day out of it.",
      park: { title: "River Walk access", note: "There’s no dedicated lot at the trail entrance. Use the published access directions and the pedestrian underpass; follow posted parking signs.", href: "https://exploretownsend.com/townsend-business-directory/townsend-river-walk-arboretum/" },
      do: { title: "Townsend River Walk & Arboretum", note: "Take the riverside path and turn back when you’ve had enough. Skip the walk if river or weather conditions make it a bad call.", href: "https://exploretownsend.com/townsend-business-directory/townsend-river-walk-arboretum/" },
      eat: apple,
      watch: "Don’t call the Cades Cove loop a quick add-on. Give it its own morning if it matters to you.",
      paid: false,
    },
    rain: {
      title: "Go inside for the mountain stories.",
      takeaway: "Townsend’s Heritage Center still works when you’re not in the mood to be out in the rain.",
      park: { title: "Heritage Center visitor parking", note: "Look for visitor parking on the center’s campus map at 123 Cromwell Drive.", href: "https://gsmheritagecenter.org/plan-your-visit", parkingAddress: "123 Cromwell Drive, Townsend, TN 37882" },
      do: { title: "Great Smoky Mountains Heritage Center", note: "Start in the museum galleries. Save the outdoor historic buildings for a break in the rain.", href: "https://gsmheritagecenter.org/plan-your-visit" },
      eat: apple,
      watch: "Check the center’s holiday hours first. There’s no need to drive across the Smokies to salvage a rainy afternoon.",
      paid: true,
    },
  },
};

export function parkingDirections(address: string) {
  const url = new URL("https://www.google.com/maps/dir/");
  url.search = new URLSearchParams({ api: "1", destination: address, travelmode: "driving" }).toString();
  return url.href;
}

export function getLocalSelection(search: string): { town: LocalTown; weather: LocalWeather } {
  const params = new URLSearchParams(search);
  const town = localTowns.find((item) => item.id === params.get("town"))?.id ?? "gatlinburg";
  return { town, weather: params.get("weather") === "rain" ? "rain" : "outside" };
}

export const localCallId = (town: LocalTown, weather: LocalWeather) => `local-call-${town}-${weather}`;
export const localCallHref = (town: LocalTown, weather: LocalWeather, homePath = "/") => `${homePath}?town=${town}&weather=${weather}#local-picks`;
export const localCallCards: GuideCard[] = localTowns.flatMap(({ id, name }) =>
  (["outside", "rain"] as const).map((weather) => {
    const call = localCalls[id][weather];
    return {
      id: localCallId(id, weather),
      category: weather === "rain" ? "do" : "see",
      href: localCallHref(id, weather),
      title: call.do.title,
      description: call.takeaway,
      area: name,
      duration: "half-day",
      outdoor: weather === "outside",
      crowdRisk: "medium",
      parkingCheck: true,
      sourceCheck: true,
      paid: call.paid,
      mobilityCaution: true,
      caution: call.watch,
    };
  }),
);
