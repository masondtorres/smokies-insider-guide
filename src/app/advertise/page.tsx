import type { Metadata } from "next";
import Link from "next/link";
import { BusinessPageShell, BusinessPathLinks } from "@/components/business-intake";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Advertise With Smoky Insider",
  description:
    "Request labeled local visibility on independent Smoky Insider. Paid placement never buys editorial judgment, safety claims or rankings.",
  alternates: { canonical: "/advertise" },
};

const advertiseHref = "#request-rates";

const packages = [
  {
    name: "Verified Local Listing",
    price: "Request a basic listing",
    href: "/business-listings#listing-request",
    items: [
      "Business name, category and town",
      "Website and contact link",
      "Short factual description",
      "Corrections accepted anytime",
    ],
  },
  {
    name: "Featured Local Listing",
    price: "Ask about placement",
    href: advertiseHref,
    items: [
      "Everything in the verified listing",
      "Featured placement in one relevant category",
      "One clear visitor call to action",
      "Clearly labeled featured placement",
    ],
  },
  {
    name: "Guide Partner",
    price: "Ask about placement",
    href: advertiseHref,
    items: [
      "Everything in the featured listing",
      "One labeled placement in a relevant planning guide",
      "Verified offer block only when a real offer exists",
      "Priority correction handling",
    ],
  },
];

export default function AdvertisePage() {
  return (
    <BusinessPageShell
      eyebrow="Local advertising"
      title="Advertise with clear labels"
      intro="Start with a verified basic listing to help travelers discover your business. A listing request does not commit you to advertising; optional featured placements are separate and clearly labeled. No traffic or ranking is guaranteed."
    >
      <BusinessPathLinks />

      <section className="business-intake-section">
        <p className="eyebrow">Inventory</p>
        <h2>Choose the level that fits the business</h2>
        <div className="business-offer-grid">
          {packages.map((pkg) => (
            <article key={pkg.name}>
              <h3>{pkg.name}</h3>
              <p><strong>{pkg.price}</strong></p>
              <ul className="business-check-list">
                {pkg.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <Link className="business-primary-action" href={pkg.href}>{pkg.name === "Verified Local Listing" ? "Request a basic listing" : "Ask about " + pkg.name}</Link>
            </article>
          ))}
        </div>
        <p>
          Optional commercial terms are handled separately. Existing paid terms are honored for the agreed period.
          Paid placement cannot buy a safety claim, a fake local endorsement or editorial ranking.
        </p>
      </section>

      <section className="business-action-panel">
        <div>
          <p className="eyebrow">Commercial inquiry</p>
          <h2>Tell us what your business helps visitors do</h2>
          <p>
            In your message, include your town, what visitors can do at your business,
            and what you’re considering. We’ll confirm the fit and discuss optional commercial terms separately.
          </p>
        </div>
        <div className="business-action-row">
          <Link className="business-primary-action" href={advertiseHref}>Request a package</Link>
          <Link className="business-secondary-action" href="/business-listings#listing-request">Request a basic listing</Link>
        </div>
      </section>

      <section id="request-rates" className="business-intake-section" aria-label="Request advertising rates">
        <ContactForm variant="advertise" />
      </section>

      <section className="business-intake-section">
        <p className="eyebrow">Before publication</p>
        <h2>What every commercial placement needs</h2>
        <ul className="business-check-list">
          <li>A real business and an authorized contact.</li>
          <li>Verified destination, contact and offer details.</li>
          <li>Clear sponsored or featured labeling.</li>
          <li>Current terms and expiration for any offer.</li>
          <li>A visitor-relevant fit that does not override editorial guidance.</li>
        </ul>
        <p><strong>No payment is collected on this website yet.</strong> Approved partners receive written terms and payment instructions directly.</p>
      </section>

      <aside className="business-trust-note">
        <strong>Businesses can buy visibility, not editorial truth.</strong>
        <p>Advertising does not purchase reviews, rankings, factual claims or inclusion in visitor-first recommendations.</p>
        <div className="business-inline-links">
          <Link href="/sponsored-content-policy">Sponsored content policy</Link>
          <Link href="/editorial-policy">Editorial policy</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </aside>
    </BusinessPageShell>
  );
}
