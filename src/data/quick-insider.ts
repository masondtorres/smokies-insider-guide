export const towns = [["gatlinburg","Gatlinburg"],["pigeon-forge","Pigeon Forge"],["sevierville","Sevierville"],["townsend","Townsend"]] as const;
export const cravings = [["any","Any food"],["bbq","Barbecue"],["quick","Quick bite"],["vegan","Vegan options"],["breakfast","Breakfast"]] as const;
export const fun = [["kids","Show with little kids"],["laughs","Show with more laughs"],["coaster","Mountain coaster"]] as const;
export const food: Record<string, Record<string,string[]>> = {
 gatlinburg:{any:["jimmy","gatbbq","food"],bbq:["gatbbq"],quick:[],vegan:[],breakfast:["food"]},
 "pigeon-forge":{any:["deli","bennett","hogg"],bbq:["bennett","hogg"],quick:["deli"],vegan:["mellow"],breakfast:[]},
 sevierville:{any:["applewood","tofu"],bbq:[],quick:[],vegan:[],breakfast:["applewood"]},
 townsend:{any:["peace"],bbq:[],quick:[],vegan:[],breakfast:[]}
};
export const activities: Record<string,string[]> = { kids:["stampede","feud"], laughs:["feud","stampede"], coaster:["coaster"] };
export const sights = ["river","dolly","sugar","cove"];
type Pick = {label:string;name:string;why:string;url:string;cta:string;address:string;note?:string;tickets?:string};
export const picks:Record<string,Pick> = {
  "stampede": {
    "label": "Pigeon Forge • Dinner show",
    "name": "Dolly Parton’s Stampede",
    "why": "Try this if the kids light up when they see horses. Dinner and the show are in one stop.",
    "url": "https://www.dollywood.com/shows/dinner-shows/dpstampede/",
    "cta": "See show & tickets",
    "address": "Dolly Parton’s Stampede Tennessee"
  },
  "feud": {
    "label": "Pigeon Forge • Dinner show",
    "name": "Hatfield & McCoy Dinner Feud",
    "why": "A better fit if the group wants big laughs and a Southern feast rather than a show built around horses.",
    "url": "https://www.dollywood.com/shows/dinner-shows/hatfield-mccoy-dinner-feud/",
    "cta": "See show & tickets",
    "address": "Hatfield & McCoy Dinner Feud Tennessee"
  },
  "coaster": {
    "label": "Gatlinburg • Mountain coaster",
    "name": "Moonshine Mountain Coaster",
    "why": "A fit if you’re already in Gatlinburg and want a ride rather than an evening built around a show.",
    "url": "https://www.moonshinemountaincoaster.com/faq/",
    "cta": "Check rider requirements",
    "note": "Check the operator before you make the drive, especially if you have little riders or the weather looks questionable.",
    "tickets": "https://www.moonshinemountaincoaster.com/buy-tickets/",
    "address": "Moonshine Mountain Coaster Tennessee"
  },
  "river": {
    "label": "Gatlinburg • Free outing",
    "name": "Gatlinburg River Walk",
    "why": "Want something low-key? Trade the Parkway crowds for a stroll by the river. There are benches and gazebos along the way.",
    "url": "https://www.gatlinburg.com/plan/guides-and-itineraries/walk-around-gatlinburg/",
    "cta": "See the walking guide",
    "address": "Gatlinburg River Walk Tennessee"
  },
  "food": {
    "label": "Gatlinburg • Breakfast",
    "name": "Pancake Pantry",
    "why": "Already downtown and in the mood for pancakes? Open the menu first and see if it fits your group.",
    "url": "https://pancakepantry.com/menus/",
    "cta": "See menu & hours",
    "address": "628 Parkway, Gatlinburg TN"
  },
  "deli": {
    "label": "Pigeon Forge • Sandwiches",
    "name": "Pigeon Forge Deli",
    "why": "Sandwiches and pretzels at the Shops of Pigeon Forge, off East Wears Valley Road. A lunch option when you want to skip a big sit-down meal.",
    "url": "https://www.mypigeonforge.com/business/pigeon-forge-deli/",
    "cta": "Check hours and details",
    "address": "159 E Wears Valley Rd, Pigeon Forge TN"
  },
  "bennett": {
    "label": "Pigeon Forge • Barbecue",
    "name": "Bennett’s Pit Bar-B-Que",
    "why": "On the Parkway. Pick this side of town if you want smoked ribs or brisket without a detour to Wears Valley Road.",
    "url": "https://www.bennetts-bbq.com/",
    "cta": "Menu and hours",
    "address": "2910 Parkway, Pigeon Forge TN"
  },
  "hogg": {
    "label": "Pigeon Forge • Barbecue",
    "name": "Boss Hogg’s BBQ Shack",
    "why": "Heading toward Wears Valley? This puts barbecue on that route. The restaurant also lists takeout.",
    "url": "https://bestbbqintown.com/",
    "cta": "Menu and hours",
    "address": "1198 Wears Valley Road, Pigeon Forge TN"
  },
  "jimmy": {
    "label": "Gatlinburg • Smokehouse and pizza",
    "name": "Jimmy’s Smokehouse & Pizza Joint",
    "why": "If you’re on East Parkway, this is the spot you may know as Three Jimmy’s. Look for the current name at 1359 East Parkway.",
    "url": "https://jimmysgatlinburg.com/",
    "cta": "Menu and hours",
    "address": "1359 East Parkway Suite F, Gatlinburg TN"
  },
  "gatbbq": {
    "label": "Gatlinburg • Barbecue",
    "name": "Bennett’s Pit Bar-B-Que",
    "why": "This is the Gatlinburg location on River Road. The Parkway location is in Pigeon Forge.",
    "url": "https://www.bennetts-bbq.com/",
    "cta": "Menu and hours",
    "address": "714 River Rd, Gatlinburg TN"
  },
  "applewood": {
    "label": "Sevierville • Southern cooking",
    "name": "Applewood Farmhouse Restaurant",
    "why": "For a sit-down country meal on Apple Valley Road. The restaurant serves breakfast, lunch and dinner.",
    "url": "https://www.applewoodfarmhouserestaurant.com/",
    "cta": "Menu and hours",
    "address": "240 Apple Valley Road, Sevierville TN"
  },
  "tofu": {
    "label": "Sevierville • Thai",
    "name": "Thai Basil",
    "why": "The current ordering menu lists tofu. Tofu alone does not mean vegan: ask whether the dish can be made without fish or oyster sauce and egg.",
    "url": "https://order.online/en-US/store/thai-basil-restaurant-sevierville-571607",
    "cta": "See the ordering menu",
    "note": "Vegan preparation and deals are not verified. Confirm with the restaurant.",
    "address": "530 Winfield Dunn Parkway, Sevierville TN"
  },
  "mellow": {
    "label": "Pigeon Forge • Vegan options",
    "name": "Mellow Mushroom",
    "why": "Want pizza without dairy? This location lists pies that can be made vegan. Ask which crust and toppings work for you.",
    "url": "https://www.mellowmushroom.com/locations/tn/pigeon-forge/2485-parkway/",
    "cta": "Visit the restaurant",
    "address": "2485 Parkway, Pigeon Forge TN"
  },
  "peace": {
    "label": "Townsend • Pizza and salads",
    "name": "Peaceful Side Social",
    "why": "If you’re already on the Townsend side, stop here for pizza or a salad rather than driving across the county for lunch.",
    "url": "https://peacefulsidesocial.com/menu/",
    "cta": "See the menu",
    "address": "7967 E Lamar Alexander Pkwy, Townsend TN"
  },
  "cove": {
    "label": "Near Townsend • Scenic drive",
    "name": "Cades Cove",
    "why": "Go here for an open valley and historic buildings. Pick a shorter stop if you’re watching the clock: the loop is one-way.",
    "url": "https://www.nps.gov/grsm/planyourvisit/cadescove.htm",
    "cta": "Check park information",
    "note": "",
    "address": "Cades Cove Loop Road, Townsend TN"
  },
  "sugar": {
    "label": "Near Gatlinburg • National park",
    "name": "Sugarlands Visitor Center",
    "why": "An easy first park stop if you’re leaving Gatlinburg and want to see the exhibits or ask a ranger what’s accessible today.",
    "url": "https://www.nps.gov/grsm/planyourvisit/sugarlands.htm",
    "cta": "Check park information",
    "address": "Sugarlands Visitor Center, Gatlinburg TN"
  },
  "dolly": {
    "label": "Sevierville • Downtown stop",
    "name": "Dolly Parton statue",
    "why": "A quick stop at the courthouse if you’re already downtown. Pair it with a walk down Bruce Street if you have a little more time.",
    "url": "https://visitsevierville.com/What-to-Do-in-Downtown-Sevierville.aspx",
    "cta": "See the downtown guide",
    "address": "125 Court Ave, Sevierville TN"
  }
};