"use client";

import { useState, useSyncExternalStore } from "react";
import { getLocalSelection, localCallHref, localCallId, localCalls, localTowns, parkingDirections, type LocalTown, type LocalWeather } from "@/data/local-calls";
import { SaveButton } from "./save-button";
import { outingUI, visitorOutings } from "@/data/visitor-outings";
import { homeForLanguage, type VisitorLanguage } from "@/lib/visitor-language";
import styles from "./local-call.module.css";

const directionLabels: Record<VisitorLanguage, [string, string]> = {
  en: ["Drive to parking", "Google Maps"],
  es: ["Ir al estacionamiento", "Google Maps"],
  de: ["Zum Parkplatz", "Google Maps"],
  "pt-br": ["Ir ao estacionamento", "Google Maps"],
  fr: ["Aller au parking", "Google Maps"],
};

const eventName = "smokies-local-call-change";
const readSearch = () => window.location.search;
const defaultSearch = () => "";
function subscribe(notify: () => void) {
  window.addEventListener(eventName, notify);
  window.addEventListener("popstate", notify);
  return () => {
    window.removeEventListener(eventName, notify);
    window.removeEventListener("popstate", notify);
  };
}

function ShareLocalCall({ town, weather, locale, title }: { town: LocalTown; weather: LocalWeather; locale: VisitorLanguage; title: string }) {
  const ui = outingUI[locale];
  const [copied, setCopied] = useState(false);
  const [manualLink, setManualLink] = useState("");

  async function share() {
    const url = new URL(localCallHref(town, weather, homeForLanguage(locale)), window.location.origin).href;
    setCopied(false);
    setManualLink("");
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      setManualLink(url);
    }
  }

  return (
    <>
      <button className={styles.share} type="button" onClick={share}>{ui.share}</button>
      <span className={styles.srOnly} role="status">{copied ? ui.copiedAlt : ""}</span>
      {copied && <span className={styles.shareFeedback} aria-hidden="true">{ui.copied}</span>}
      {manualLink && (
        <label className={styles.manualLink}>
          {ui.manual}
          <input readOnly value={manualLink} onFocus={(event) => event.currentTarget.select()} />
        </label>
      )}
    </>
  );
}

export function LocalCall({ locale = "en" }: { locale?: VisitorLanguage }) {
  const search = useSyncExternalStore(subscribe, readSearch, defaultSearch);
  const { town, weather } = getLocalSelection(search);
  const ui = outingUI[locale];
  const base = localCalls[town][weather];
  const copy = locale !== "en" ? visitorOutings[locale][town][weather] : null;
  const call = copy ? {
    ...base, title: copy[0], takeaway: copy[1], watch: copy[7],
    park: { ...base.park, title: copy[2], note: copy[3] },
    do: { ...base.do, title: copy[4], note: copy[5] },
    eat: { ...base.eat, note: copy[6] },
  } : base;

  function choose(nextTown: LocalTown, nextWeather: LocalWeather) {
    const url = new URL(window.location.href);
    url.searchParams.set("town", nextTown);
    url.searchParams.set("weather", nextWeather);
    window.history.replaceState(null, "", url);
    window.dispatchEvent(new Event(eventName));
  }

  return (
    <section id="local-picks" className={styles.outer} aria-labelledby="local-call-title">
      <div className={styles.panel}>
        <div className={styles.side}>
          <p className={styles.kicker}><span aria-hidden="true" /> {ui.kicker}</p>
          <h2 id="local-call-title">{ui.heading}</h2>
          <p className={styles.pitch}>{ui.pitch}</p>
          <fieldset>
            <legend>{ui.town}</legend>
            <div className={styles.townOptions}>
              {localTowns.map((item) => <button type="button" aria-pressed={town === item.id} key={item.id} onClick={() => choose(item.id, weather)}>{item.name}</button>)}
            </div>
          </fieldset>
          <fieldset>
            <legend>{ui.weather}</legend>
            <div className={styles.weatherOptions}>
              <button type="button" aria-pressed={weather === "outside"} onClick={() => choose(town, "outside")}>{ui.outside}</button>
              <button type="button" aria-pressed={weather === "rain"} onClick={() => choose(town, "rain")}>{ui.rain}</button>
            </div>
          </fieldset>
        </div>
        <div className={styles.result}>
          <div aria-live="polite" aria-atomic="true">
            <p className={styles.label}>{localTowns.find((item) => item.id === town)?.name} · {weather === "rain" ? ui.rain : ui.outsideLabel}</p>
            <h3>{call.title}</h3>
            <p className={styles.takeaway}>{call.takeaway}</p>
          </div>
          <ol role="list" className={styles.stops}>
            {([[ui.stops[0], call.park], [ui.stops[1], call.do], [ui.stops[2], call.eat]] as const).map(([label, stop]) => (
              <li key={label}>
                <span className={styles.stopLabel}>{label}</span>
                <a href={stop.href} target="_blank" rel="noopener noreferrer">{stop.title}<svg className={styles.arrow} aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12 12 4M6 4h6v6"/></svg><span className={styles.srOnly}> ({ui.newTab})</span></a>
                <p>{stop.note}</p>
                {stop.parkingAddress && (
                  <a className={styles.directions} href={parkingDirections(stop.parkingAddress)} target="_blank" rel="noopener noreferrer">
                    <svg className={styles.directionIcon} aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8c0 4-6 9-6 9S4 12 4 8a6 6 0 1 1 12 0Z"/><circle cx="10" cy="8" r="2"/></svg>
                    {directionLabels[locale][0]}<span className={styles.srOnly}> ({directionLabels[locale][1]}, {ui.newTab})</span>
                  </a>
                )}
              </li>
            ))}
          </ol>
          <aside className={styles.watch}><strong>{ui.avoid}</strong><p>{call.watch}</p></aside>
          <div className={styles.actions}>
            <SaveButton id={localCallId(town, weather)} labels={{ save: ui.save, saved: ui.saved }} />
            <ShareLocalCall key={locale + localCallId(town, weather)} town={town} weather={weather} locale={locale} title={call.title} />
          </div>
          <p className={styles.actionNote}>{ui.verify}</p>
        </div>
      </div>
    </section>
  );
}
