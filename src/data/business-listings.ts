export type BusinessCategory =
  | "restaurant"
  | "cabin or lodging"
  | "attraction"
  | "shop"
  | "guide"
  | "photographer"
  | "venue"
  | "service business"
  | "other";

export type BusinessListing = {
  id: string;
  name: string;
  category: BusinessCategory;
  location: string | null;
  address: string | null;
  phone: string | null;
  website: string | null;
  hours: string | null;
  description: string | null;
  photos: string[];
  map: string | null;
  coupons: string | null;
  featuredOffer: string | null;
  tags: string[];
  familyFriendlyStatus: "yes" | "no" | "unknown";
  localNotes: string | null;
  priceRange: string | null;
  bookingLink: string | null;
  socialLinks: string[];
  placementStatus: "standard" | "featured" | "sponsored" | "unknown";
  claimStatus: "unclaimed" | "claim requested" | "claimed" | "unknown";
  verifiedAt: string | null;
};

export const businessListingFields = [
  "name",
  "category",
  "location",
  "address",
  "phone",
  "website",
  "hours",
  "description",
  "photos",
  "map",
  "coupons",
  "featured offer",
  "tags",
  "family-friendly status",
  "local notes",
  "price range",
  "booking link",
  "social links",
  "sponsorship or featured status",
  "claim option",
] as const;

// Publish only real, reviewed submissions. Unconfirmed fields remain null.
export const publishedBusinessListings: BusinessListing[] = [{
  id: "smoky-mountains-lodge",
  name: "Smoky Mountains Lodge",
  category: "cabin or lodging",
  location: "Wears Valley, Tennessee",
  address: null,
  phone: null,
  website: "https://smokymountainslodge.com/",
  hours: null,
  description: "Three-bedroom mountain cabin sleeping up to ten, with three bathrooms, a game room and a covered outdoor hot tub.",
  photos: ["/images/listings/smoky-mountains-lodge-exterior.webp", "/images/listings/smoky-mountains-lodge-hot-tub.webp"],
  map: null,
  coupons: null,
  featuredOffer: null,
  tags: ["Wears Valley", "cabin", "game room", "hot tub"],
  familyFriendlyStatus: "yes",
  localNotes: "Two king bedrooms and one queen bedroom; four twin beds share the game room. Seasonal community pool access; confirm dates with the host.",
  priceRange: null,
  bookingLink: "https://smokymountainslodge.com/",
  socialLinks: [],
  placementStatus: "standard",
  claimStatus: "unknown",
  verifiedAt: "2026-12-24",
}];
