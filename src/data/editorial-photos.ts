export type EditorialPhoto = {
  file: string;
  caption: string;
  credit: string;
  rights: string;
  source?: string;
  license?: string;
};

export const editorialPhotos = {
  gatlinburg: {
    file: "gatlinburg-bypass", caption: "Gatlinburg from the Bypass", credit: "Macdon",
    rights: "CC0 1.0", license: "https://creativecommons.org/publicdomain/zero/1.0/",
    source: "https://commons.wikimedia.org/wiki/File:Gatlinburg,_Tennessee_IMG_6789.jpg",
  },
  wheel: {
    file: "pigeon-forge-wheel", caption: "The Great Smoky Mountain Wheel, Pigeon Forge", credit: "Sarah Stierch",
    rights: "CC0 1.0", license: "https://creativecommons.org/publicdomain/zero/1.0/",
    source: "https://commons.wikimedia.org/wiki/File:The_Great_Smoky_Mountain_Wheel_-_October_2025_-_Sarah_Stierch_01.jpg",
  },
  courthouse: {
    file: "sevierville-courthouse", caption: "Sevier County Courthouse, Sevierville", credit: "Roc0ast3r",
    rights: "CC0 1.0", license: "https://creativecommons.org/publicdomain/zero/1.0/",
    source: "https://commons.wikimedia.org/wiki/File:Sevier_County_Courthouse_with_flag_of_the_United_States_-_2.jpg",
  },
  wye: {
    file: "townsend-wye", caption: "Little River at the Townsend Wye", credit: "David Ratledge",
    rights: "CC BY 4.0", license: "https://creativecommons.org/licenses/by/4.0/",
    source: "https://commons.wikimedia.org/wiki/File:The_Townsend_Wye_-_Great_Smoky_Mountains_National_Park_-_August_9,_2026.jpg",
  },
  mill: {
    file: "pigeon-forge-old-mill", caption: "The Old Mill, Pigeon Forge", credit: "Billy Hathorn",
    rights: "CC BY 3.0", license: "https://creativecommons.org/licenses/by/3.0/",
    source: "https://commons.wikimedia.org/wiki/File:The_Old_Mill_in_Pigeon_Forge,_TN_IMG_5104.JPG",
  },
  cove: { file: "cades-cove-autumn", caption: "Cades Cove in fall", credit: "National Park Service", rights: "Public domain" },
  cascades: { file: "ramsey-cascades", caption: "Ramsey Cascades", credit: "National Park Service", rights: "Public domain" },
  cabin: { file: "historic-appalachian-cabins", caption: "Historic Appalachian cabins", credit: "TVA / National Archives", rights: "Public domain" },
  ogle: { file: "noah-ogle-cabin", caption: "Noah Bud Ogle Cabin", credit: "National Park Service", rights: "Public domain" },
  ridge: {
    file: "kuwohi-east-view", caption: "View east from Kuwohi", credit: "Acroterion",
    rights: "CC BY-SA 4.0", license: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: "https://commons.wikimedia.org/wiki/File:View_east_from_Clingman%27s_Dome_GSMNP_NC1.jpg",
  },
} satisfies Record<string, EditorialPhoto>;
