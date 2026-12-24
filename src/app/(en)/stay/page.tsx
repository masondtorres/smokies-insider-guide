import type { Metadata } from "next";
import { PublishedLodgingListing } from "@/components/published-lodging-listing";
import { CategoryPage } from "@/components/category-page";
import { PlaceList } from "@/components/place-list";
import { placesByKind } from "@/data/places";

const title = "Smoky Mountains Cabins and Lodging Guide";
const description = "Find cabin and lodge starting points, check cabin access and parking, and choose a base for Gatlinburg, Pigeon Forge, Sevierville or Townsend.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/stay" },
  openGraph: {
    type: "website",
    siteName: "Smoky Insider",
    title: `${title} | Smoky Insider`,
    description,
    url: "/stay",
    locale: "en_US",
    images: [{ url: "/images/photos/kuwohi-east-view.jpg", width: 1583, height: 1000, alt: "View east from Kuwohi, photographed by Acroterion (CC BY-SA 4.0)" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | Smoky Insider`,
    description,
    images: ["/images/photos/kuwohi-east-view.jpg"],
  },
};

export default function Page() {
  return (
    <>
      <CategoryPage category="stay" />
      <div className="si-width">
        <PublishedLodgingListing />
        <PlaceList
          title="Verified lodging starting points"
          intro="Start with official property sites. Availability and rates are not invented here."
          items={placesByKind("lodging")}
        />
      </div>
    </>
  );
}
