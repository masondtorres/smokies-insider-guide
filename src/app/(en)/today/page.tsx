import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/guide";
import { formatCheckedAt, getTodayConditions } from "@/lib/conditions";
import { breadcrumbSchema, webPageSchema } from "@/lib/seoSchema";
import { todayAlternates } from "@/lib/visitor-language";
import "@/app/decision-tools.css";

export const revalidate = 900;

export const metadata: Metadata = {
  title: "Today in the Smokies | What to Check Before You Leave",
  description: "Morning checks for Great Smoky Mountains roads, weather, traffic, parking, events and a same-town backup. Official sources stay in control of changing facts.",
  alternates: { canonical: "/today", languages: todayAlternates },
};

export default async function TodayPage() {
  const conditions = await getTodayConditions();
  return (
    <main className="today-page">
      <header className="today-hero">
        <p className="home-kicker">Before you leave the cabin</p>
        <h1>What should I check before I pull out?</h1>
        <p>Weather can be refreshed from the National Weather Service. Roads, lots, trolleys, tickets and town events stay with the official source.</p>
        <p className="today-checked">Weather layer last checked {formatCheckedAt(conditions.checkedAt)}. This is not a live traffic feed and it does not replace the National Park Service.</p>
        <p><Link href="/es/today" hrefLang="es" lang="es">Consultar en español</Link></p>
      </header>
      <div className="today-board">
        <section className="today-block" aria-labelledby="road-closures">
          <p className="today-flag">Road closures · Official sources</p>
          <h2 id="road-closures">Check roads before driving</h2>
          <p>Live open/closed status is not verified on this page. Ice, snow, fallen trees and maintenance can close a road without notice. An absent listing here does not mean a road is open.</p>
          {Date.parse(conditions.checkedAt) < Date.parse("2027-01-02T15:00:00Z") && <p><strong>NPS alert, Jan 1, 2027:</strong> U.S. 441 / Newfound Gap Road between Gatlinburg and Cherokee was scheduled to close at 6 p.m. Eastern. Reopening has not been confirmed here. Check the official NPS road conditions below before driving.</p>}
          <ul>
            <li><a href="https://www.nps.gov/grsm/planyourvisit/conditions.htm" rel="noopener noreferrer">NPS current park road closures and alerts</a> — including Newfound Gap Road (US 441).</li>
            <li><a href="https://www.nps.gov/grsm/planyourvisit/seasonalroads.htm" rel="noopener noreferrer">NPS seasonal road schedule</a>.</li>
            <li><a href="https://smartway.tn.gov/" rel="noopener noreferrer">TDOT SmartWay Tennessee road incidents and traffic</a>.</li>
          </ul>
          <p className="today-meta">Official link destinations checked Jan 1, 2027. Open them immediately before departure for the latest agency information.</p>
        </section>
        <section className="today-block" aria-labelledby="trail-closures">
          <p className="today-flag">Trail closures · National Park Service</p>
          <h2 id="trail-closures">Check the trail and its access road</h2>
          {Date.parse(conditions.checkedAt) < Date.parse("2027-01-08T16:00:00Z") ? (
            <>
              <p>Selected restrictions from the official NPS list, reviewed Jan 1, 2027 (agency list last updated Dec 16, 2026). Not a live or complete list; reopening is not verified.</p>
              <ul>
                <li>Laurel Falls Trail: closed from Fighting Creek Gap Road to the Little Greenbrier/Cove Mountain junction for rehabilitation.</li>
                <li>Big Creek Trail: first two miles open to Mouse Creek Falls; beyond the falls closed.</li>
                <li>Gunter Fork and Swallow Fork trails: closed.</li>
              </ul>
            </>
          ) : <p>The Jan 1 trail snapshot has expired. Current trail status is unverified here; consult the official list below.</p>}
          <p><a href="https://www.nps.gov/grsm/planyourvisit/temproadclose.htm" rel="noopener noreferrer">Full official NPS trail and road closure list</a>. For backcountry trail or campsite updates, call NPS at <a href="tel:+18654361297">(865) 436-1297</a>. Check the trailhead access road as well, and choose a backup before losing cellular service.</p>
        </section>
        {Date.parse(conditions.checkedAt) < Date.parse("2027-01-15T17:00:00Z") && (
          <section className="today-block" aria-labelledby="cades-cove-closure">
            <p className="today-flag">Park notice · Updated Dec 31, 2026</p>
            <h2 id="cades-cove-closure">Cades Cove closes during two January workweeks</h2>
            <p>For hazard-tree removal, Cades Cove and the Rich Mountain Trail Loop will be closed to drivers, cyclists and walkers Jan 4–8 and Jan 11–15, 2027. The park plans to reopen the cove at noon Friday Jan 8 for the weekend, and again at noon Friday Jan 15.</p>
            <p>Plan a different stop on closure days and check the current park notice before driving. <a href="https://www.nps.gov/grsm/learn/news/cades-cove-to-close-on-weekdays-for-hazard-tree-removal-jan-4-15.htm" rel="noopener noreferrer">Read the National Park Service announcement</a>.</p>
          </section>
        )}
        <section className="today-weather">
          <div>
            <p className="today-flag">Weather</p>
            <h2>Town elevation</h2>
            {conditions.weatherTown.status === "available" && conditions.weatherTown.period ? (
              <p><strong>{conditions.weatherTown.period.shortForecast}{conditions.weatherTown.period.temperature != null ? `, ${conditions.weatherTown.period.temperature} ${conditions.weatherTown.period.temperatureUnit}` : ""}</strong></p>
            ) : (
              <p>Automatic forecast refresh failed. Open the National Weather Service page.</p>
            )}
            <p className="today-meta">Source: {conditions.weatherTown.sourceName}. Last checked {formatCheckedAt(conditions.weatherTown.checkedAt)}. <a href={conditions.weatherTown.sourceUrl} rel="noopener noreferrer">Official forecast office</a></p>
          </div>
          <div>
            <h2>High country</h2>
            {conditions.weatherHighCountry.status === "available" && conditions.weatherHighCountry.period ? (
              <p><strong>{conditions.weatherHighCountry.period.shortForecast}{conditions.weatherHighCountry.period.temperature != null ? `, ${conditions.weatherHighCountry.period.temperature} ${conditions.weatherHighCountry.period.temperatureUnit}` : ""}</strong></p>
            ) : (
              <p>Automatic high-country refresh failed. Treat ridge weather as different from town weather.</p>
            )}
            <p className="today-meta">Source: {conditions.weatherHighCountry.sourceName}. Last checked {formatCheckedAt(conditions.weatherHighCountry.checkedAt)}. <a href={conditions.weatherHighCountry.sourceUrl} rel="noopener noreferrer">Official forecast office</a></p>
          </div>
        </section>
        <section className="today-block">
          <p className="today-flag">Current advisory</p>
          <h2>NWS alerts for the Gatlinburg forecast zone</h2>
          {conditions.alertsStatus === "unavailable" ? (
            <p>Alert refresh failed. Check the forecast office before you ignore a watch or warning.</p>
          ) : conditions.alerts.length === 0 ? (
            <p>No active NWS alerts were returned for zone TNZ074 when this page last checked.</p>
          ) : (
            <ul>{conditions.alerts.map((alert) => <li key={alert.headline}><strong>{alert.event}.</strong> {alert.headline}</li>)}</ul>
          )}
          <p className="today-meta">Source: National Weather Service. <a href={conditions.alertsSourceUrl} rel="noopener noreferrer">Open NWS Morristown</a></p>
        </section>
        <section className="today-block">
          <p className="today-flag">Seasonal warning</p>
          <h2>{conditions.seasonal.title}</h2>
          <p>{conditions.seasonal.text}</p>
        </section>
        <section className="today-block today-backup">
          <p className="today-flag">Backup plan</p>
          <h2>{conditions.backup.title}</h2>
          <p>{conditions.backup.text}</p>
          <p><Link href={conditions.backup.href}>Open the backup path</Link></p>
        </section>
        <section className="today-block">
          <p className="today-flag">Official checks</p>
          <h2>Open the source that can still change the plan</h2>
          <div className="today-checks">
            {conditions.officialChecks.map((item) => (
              <article key={item.id}>
                <h3>{item.title}</h3>
                <p>{item.why}</p>
                <p className="today-meta">Official source: {item.sourceName}. Not automatically refreshed here. <a href={item.sourceUrl} rel="noopener noreferrer">Open official source</a></p>
              </article>
            ))}
          </div>
        </section>
      </div>
      <JsonLd data={webPageSchema({ path: "/today", title: "Today in the Smokies | What to Check Before You Leave", description: metadata.description ?? "", dateModified: "2027-01-01" })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Today", url: "/today" }])} />
    </main>
  );
}
