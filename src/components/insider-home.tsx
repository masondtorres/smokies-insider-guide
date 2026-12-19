import { NewsletterForm } from "./newsletter-form";
import { getNewsletterConfig } from "@/lib/newsletter";
import Image from "next/image";
import Link from "next/link";
import styles from "./insider-home.module.css";

const photos = "/images/photos/";
const quickLinks = [
  { label: "Things to do", type: "compass", href: "/do" },
  { label: "Where to eat", type: "eat", href: "/eat" },
  { label: "Scenic stops", type: "mountain", href: "/see" },
  { label: "Events", type: "calendar", href: "/events" },
  { label: "Deals & free stops", type: "tag", href: "/deals" },
] as const;

const outings = [
  { town: "Gatlinburg", kind: "Easy stroll", title: "Walk the river, not the Parkway", text: "Take a breather on the River Walk. Look for parking once and keep the rest of the outing downtown.", href: "/gatlinburg-without-walking-too-much", action: "See the easy Gatlinburg plan", art: "river" },
  { town: "Pigeon Forge", kind: "Rainy-day pick", title: "Give a rainy afternoon one main stop", text: "Try WonderWorks if the kids want hands-on exhibits. Check tickets first, then keep dinner on the same side of town.", href: "/rainy-day-smokies-with-kids", action: "Find an indoor backup", art: "rain" },
  { town: "Townsend side", kind: "Scenic drive", title: "Give Cades Cove the morning", text: "Make the valley the main event. The one-way loop can take longer than you expect, so check park alerts before leaving.", href: "/cades-cove-first-time-guide", action: "Plan the Cades Cove loop", art: "cove" },
] as const;

const towns = [
  { name: "Gatlinburg", line: "Walk downtown or head into the park.", href: "/gatlinburg" },
  { name: "Pigeon Forge", line: "Shows, rides, and rainy-day options.", href: "/pigeon-forge" },
  { name: "Sevierville", line: "A courthouse square, local food, and a slower stop.", href: "/sevierville" },
  { name: "Townsend", line: "The quiet side, with river time and Cades Cove nearby.", href: "/townsend" },
] as const;

const tools = [
  { label: "Check before you leave", body: "Weather by elevation and official park alerts.", href: "/today", type: "mountain" },
  { label: "Park once, walk more", body: "Compare parking and trolley options before you drive downtown.", href: "/parking-traffic", type: "compass" },
  { label: "Find a free or cheap stop", body: "Make a good day without making every stop a ticket.", href: "/free-and-cheap-smokies", type: "tag" },
] as const;

function Icon({ name }: { name: string }) {
  const shapes: Record<string, React.ReactNode> = {
    compass: <><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/></>,
    eat: <><path d="M5 3v6a3 3 0 0 0 6 0V3M8 3v18m9-6h3V3c-3 2-4 6-4 9v3m4 0v6"/></>,
    mountain: <><path d="m2 19 6.5-11 3.2 5L15 5l7 14H2Zm11-9 2 2 2-2"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 11h18m-13 5h2m4 0h2"/></>,
    tag: <><path d="m3 12 9 9 9-9V3h-9l-9 9Z"/><circle cx="16" cy="8" r="1"/></>,
    river: <><path d="M3 8c3.5 0 5.5-3 9-3s5.5 3 9 3M3 13c3.5 0 5.5-3 9-3s5.5 3 9 3M3 18c3.5 0 5.5-3 9-3s5.5 3 9 3"/></>,
    rain: <><path d="M6 15a4 4 0 0 1-.3-8A6 6 0 0 1 17 8a3.5 3.5 0 0 1 .5 7H6Zm3 3-1 3m5-3-1 3m5-3-1 3"/></>,
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{shapes[name]}</svg>;
}

export default function InsiderHome() {
  return (
    <main className={styles.home}>
      <section className={styles.heroWrap} aria-labelledby="home-heading">
        <div className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Your independent Smokies guide</p>
            <h1 id="home-heading">Find your next good stop in the Smokies.</h1>
            <p>Pick a town, find something worth doing, and know what to check before you go. From a quick Gatlinburg walk to a whole morning in Cades Cove.</p>
            <div className={styles.heroActions}>
              <a className={styles.primary} href="#local-picks">Find something to do</a>
              <Link className={styles.secondary} href="/start-planning">Build a day plan</Link>
            </div>
          </div>
          <figure className={styles.heroPhoto}>
            <Image src={photos + "oconaluftee-sunrise.webp"} alt="Golden sunrise over layered Smoky Mountain ridges at Oconaluftee Valley Overlook" fill sizes="(max-width: 760px) 100vw, 54vw" preload />
            <figcaption><span>Sunrise at Oconaluftee Valley Overlook</span><small><Link href="/photo-credits">Photo: Thom McManus / National Park Service</Link></small></figcaption>
          </figure>
        </div>
        <nav className={styles.quick} aria-label="Explore by interest">
          {quickLinks.map(({label, type, href}) => <Link key={href} href={href}><Icon name={type}/><span>{label}</span></Link>)}
        </nav>
      </section>

      <section className={styles.wrap + " " + styles.signupSection} aria-labelledby="trip-notes-heading">
        <div className={styles.signup}>
          <div>
            <p className={styles.eyebrow}>Smokies trip notes</p>
            <h2 id="trip-notes-heading">Know where to park before you go.</h2>
            <p>Get a first parking choice and a backup for Gatlinburg, Pigeon Forge and the national park.</p>
          </div>
          <div>
            {getNewsletterConfig() ? <NewsletterForm /> : null}
            <Link className={styles.inlineLink} href="/parking-timing-cheat-sheet">Open the free parking guide <span aria-hidden="true">&nbsp;→</span></Link>
          </div>
        </div>
      </section>

      <section className={styles.wrap + " " + styles.picksSection} id="local-picks" aria-labelledby="picks-heading">
        <header className={styles.sectionHeader}>
          <div><p className={styles.eyebrow}>The Insider shortlist</p><h2 id="picks-heading">Three good places to start</h2><p>Pick the outing that fits the time, weather, and people you have with you.</p></div>
          <Link className={styles.inlineLink} href="/do">Browse more things to do</Link>
        </header>
        <div className={styles.picks}>
          {outings.map(({town,kind,title,text,href,action,art}) => <article className={styles.pick} key={href}>
            <div className={styles.art + " " + styles[art]} aria-hidden="true">
              {art === "cove" ? <Image src={photos + "cades-cove-gregg-cable-house.webp"} alt="" fill sizes="(max-width: 700px) 100vw, 34vw" /> : <Icon name={art}/>}
              <span>{kind}</span>
            </div>
            <div className={styles.pickCopy}><p className={styles.eyebrow}>{town}</p><h3>{title}</h3><p>{text}</p><Link className={styles.inlineLink} href={href}>{action}</Link></div>
          </article>)}
        </div>
      </section>

      <section className={styles.townSection} aria-labelledby="town-heading">
        <div className={styles.wrap}>
          <header className={styles.sectionHeader}><div><p className={styles.eyebrow}>Explore by town</p><h2 id="town-heading">Start close to where you are</h2><p>Pick the area first. Spend less time crossing town and more time on the trip.</p></div></header>
          <div className={styles.towns}>
            {towns.map(({name,line,href}) => <Link key={href} href={href}><Icon name="mountain"/><h3>{name}</h3><p>{line}</p></Link>)}
          </div>
        </div>
      </section>

      <section className={styles.wrap + " " + styles.toolsSection} aria-labelledby="tools-heading">
        <header className={styles.sectionHeader}><div><p className={styles.eyebrow}>Good to know</p><h2 id="tools-heading">Save yourself a wasted drive</h2></div></header>
        <div className={styles.toolGrid}>
          {tools.map(({label,body,href,type}) => <Link key={href} href={href}><Icon name={type}/><h3>{label}</h3><p>{body}</p></Link>)}
        </div>
      </section>

      <section className={styles.wrap + " " + styles.lastSection} aria-labelledby="plan-heading">
        <div className={styles.plan}>
          <div><p className={styles.eyebrow}>Make it your trip</p><h2 id="plan-heading">Put a good Smokies day together.</h2><p>Tell us where you’re staying, who’s coming, and how much time you have. Save the stops that work for you.</p></div>
          <Link className={styles.primary} href="/start-planning">Start planning</Link>
        </div>
      </section>
    </main>
  );
}
