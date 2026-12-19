import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PrintButton } from "@/components/print-button";
import { nationalParkLinks, trailheads } from "@/data/field-guide";
import { localCallHref } from "@/data/local-calls";
import styles from "./field-guide.module.css";

export const metadata: Metadata = {
  title: "Smokies Insider Field Guide: Towns, Maps, Trolleys & Deals",
  description: "Get your bearings in Gatlinburg, Pigeon Forge, Sevierville and Townsend. Find town plans, official maps, trolley routes, parking, and deals before you go.",
  alternates: { canonical: "/field-guide" },
};

const handy = [
  { title: "Check before you drive", desc: "Start with the latest available weather and park notices.", href: "/today" },
  { title: "Pick your parking first", desc: "Find your first choice and a backup.", href: "/parking-timing-cheat-sheet" },
  { title: "Find a deal worth using", desc: "Free stops and savings without booking a day around a coupon.", href: "/deals" },
] as const;

function OfficialLinks({ links }: { links: ReadonlyArray<{label: string; href: string}> }) {
  return <ul role="list" className={styles.sources}>
    {links.map(({ label, href }) => <li key={href}><a href={href}>{label}</a></li>)}
  </ul>;
}

export default function FieldGuidePage() {
  return <main className={styles.page}>
    <header className={styles.hero}>
      <div className={styles.heroCopy}>
        <p className={styles.eyebrow}>Smokies Insider Guide / Field Guide</p>
        <h1>Get your bearings.</h1>
        <p>Know where to park, which map to open, and what’s worth doing once you get out of the car.</p>
        <nav aria-label="Jump to a town" className={styles.jumps}>
          {trailheads.map((town) => <a key={town.id} href={`#${town.id}`}>{town.name}</a>)}
          <a href="#national-park">National park</a>
        </nav>
      </div>
      <figure className={styles.photo}>
        <Image src="/images/photos/cades-cove-gregg-cable-house.webp" alt="Gregg-Cable House in Cades Cove" fill sizes="(max-width: 700px) 100vw, 46vw" preload />
        <figcaption>Gregg-Cable House, Cades Cove · <Link href="/photo-credits">NPS photo</Link></figcaption>
      </figure>
    </header>
    <nav className={styles.handy} aria-label="Useful trip checks">
      {handy.map(({ title, desc, href }) => <Link key={href} href={href}><strong>{title} <span aria-hidden="true"> →</span></strong><span>{desc}</span></Link>)}
    </nav>
    <section aria-labelledby="towns-title">
      <div className={styles.sectionTitle}><div><p className={styles.eyebrow}>Four starting points</p><h2 id="towns-title">Pick one side of town. Stay awhile.</h2></div><PrintButton label="Print this guide" /></div>
      <div className={styles.towns}>
        {trailheads.map((town, index) => <article id={town.id} className={styles.town} key={town.id} aria-labelledby={`town-${town.id}`}>
          <p className={styles.eyebrow}>0{index + 1} / {town.name}</p>
          <h3 id={`town-${town.id}`}>{town.mood}</h3>
          <p>{town.tip}</p>
          <div className={styles.townActions}>
            <Link href={localCallHref(town.id, "outside")}>Get a three-hour plan</Link>
            <Link href={`/${town.id}`}>Read the town guide</Link>
          </div>
          <div className={styles.sourceBox}><p className={styles.eyebrow}>Go straight to the source</p><OfficialLinks links={town.links} /></div>
        </article>)}
      </div>
    </section>
    <section id="national-park" className={styles.park} aria-labelledby="park-title">
      <p className={styles.eyebrow}>Beyond town</p>
      <h2 id="park-title">Going into the national park?</h2>
      <p>Save the official map before you lose signal. Check road alerts and parking-tag rules before you set out. Don’t count on a town parking pass covering a stop inside the park.</p>
      <OfficialLinks links={nationalParkLinks} />
    </section>
    <p className={styles.note}>Hours, fares and offers can change. Check the source before you drive or buy. This guide isn’t affiliated with the parks or businesses it lists.</p>
  </main>;
}
